import { drizzle } from "drizzle-orm/postgres-js";
import { sql } from "drizzle-orm";
import { pgTable, uuid, text, jsonb } from "drizzle-orm/pg-core";
import { Resend } from "resend";
import { createHash } from "node:crypto";
import { createConnection } from "node:net";
import { z } from "zod";
import type { Kind } from "./enquiry";
const config = z
  .object({
    DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }).optional(),
    RESEND_API_KEY: z.string().min(5).optional(),
    MAIL_FROM: z.email().optional(),
    ENQUIRY_TO: z.email().optional(),
    TRUST_PROXY: z.enum(["true", "false"]).optional(),
    CLAMD_HOST: z.string().optional(),
    CLAMD_PORT: z.coerce.number().int().positive().max(65535).default(3310),
  })
  .refine(
    (e) =>
      [e.MAIL_FROM, e.RESEND_API_KEY, e.ENQUIRY_TO].filter(Boolean).length %
        3 ===
      0,
    "Configure all three email variables together.",
  );
const env = config.parse(
  Object.fromEntries(Object.entries(process.env).filter(([, v]) => v)),
);
const db = env.DATABASE_URL
  ? drizzle({
      connection: {
        url: env.DATABASE_URL,
        max: 3,
        prepare: false,
        connect_timeout: 6,
      },
    })
  : null;
const enquiries = pgTable("enquiries", {
  id: uuid().defaultRandom().primaryKey(),
  kind: text(),
  payload: jsonb(),
  resume: text("resume_base64"),
});
const mail = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;
const cache = new Map<string, number>();
let period = 0;
export async function allowed(req: Request) {
  const ip =
    env.TRUST_PROXY === "true" || process.env.VERCEL
      ? req.headers.get("x-forwarded-for")?.split(",")[0]
      : "local";
  const window = Math.floor(Date.now() / 600000);
  const bucket = createHash("sha256")
    .update(window + ":" + ip)
    .digest("hex");
  if (db) {
    const [row] = await db.execute(
      sql`insert into enquiry_limits values (${bucket},1,now()+interval '11 minutes') on conflict(bucket) do update set hits=enquiry_limits.hits+1 returning hits`,
    );
    if (Math.random() < 0.05)
      await db.execute(
        sql`delete from enquiry_limits where expires_at < now()`,
      );
    return Number(row.hits) <= 8;
  }
  if (window !== period) {
    cache.clear();
    period = window;
  }
  if (cache.size > 10000) return false;
  cache.set(bucket, (cache.get(bucket) || 0) + 1);
  return cache.get(bucket)! <= 8;
}
export async function clean(pdf: Buffer) {
  if (!env.CLAMD_HOST) throw Error("Scanner offline");
  return new Promise<boolean>((resolve, reject) => {
    const s = createConnection(env.CLAMD_PORT, env.CLAMD_HOST!);
    s.setTimeout(9000, () => s.destroy(Error("Timeout")));
    s.once("error", reject);
    s.once("connect", () => {
      s.write("zINSTREAM\0");
      const length = Buffer.alloc(4);
      length.writeUInt32BE(pdf.length);
      s.write(length);
      s.write(pdf);
      s.write(Buffer.alloc(4));
    });
    let response = "";
    s.on("data", (c) => {
      response += c;
    });
    s.once("end", () => {
      if (response.includes("FOUND")) resolve(false);
      else if (response === "stream: OK\0") resolve(true);
      else reject(Error("Scan failed"));
    });
  });
}
export async function deliver(
  kind: Kind,
  payload: Record<string, string | undefined>,
  resume?: Buffer,
) {
  const [record] = db
    ? await db
        .insert(enquiries)
        .values({ kind, payload, resume: resume?.toString("base64") })
        .returning({ id: enquiries.id })
    : [];
  if (mail) {
    try {
      const result = await mail.emails.send({
        from: env.MAIL_FROM!,
        to: env.ENQUIRY_TO!,
        replyTo: payload.email,
        subject: "IGT website / " + kind,
        text: Object.entries(payload)
          .map(([k, v]) => k + " — " + v)
          .join("\n"),
        attachments: resume
          ? [{ filename: "application.pdf", content: resume }]
          : undefined,
      });
      if (result.data?.id) {
        if (db && record)
          await db.execute(
            sql`update enquiries set notified=true where id=${record.id}`,
          );
        return true;
      }
    } catch {
      /* A committed record remains available to staff. */
    }
    console.error("IGT notification failed");
  }
  return !!record;
}
