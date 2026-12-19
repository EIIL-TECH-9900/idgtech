import { limit, kinds, schemas, type Kind } from "@/lib/enquiry";
import { allowed, clean, deliver } from "@/lib/delivery";
import { origin } from "@/config/site";
const fail = (status: number, error: string) =>
  Response.json({ error }, { status });
export async function POST(
  req: Request,
  { params }: { params: Promise<{ kind: string }> },
) {
  const kind = (await params).kind as Kind;
  if (!kinds.includes(kind)) return fail(404, "Unknown form.");
  if (req.headers.get("origin") !== (origin || new URL(req.url).origin))
    return fail(403, "Submit from the website.");
  const length = Number(req.headers.get("content-length"));
  if (!length || length > limit + 64000)
    return fail(413, "Check the form size.");
  const offline = () =>
    fail(
      503,
      "Enquiry delivery is unavailable. Your message was not sent. Please try later.",
    );
  try {
    if (!(await allowed(req)))
      return fail(429, "Too many enquiries. Please wait ten minutes.");
  } catch {
    return offline();
  }
  let body: FormData;
  try {
    body = await req.formData();
  } catch {
    return fail(400, "Invalid form.");
  }
  const parsed = schemas[kind].safeParse(Object.fromEntries(body));
  if (!parsed.success)
    return fail(422, "Check all required fields and consent.");
  const file = body.get("resume");
  let pdf: Buffer | undefined;
  if (file instanceof File && file.size) {
    const bad = () =>
      fail(
        422,
        "Choose a valid PDF up to 2 MB without scripts or attachments.",
      );
    if (
      kind !== "career" ||
      file.type !== "application/pdf" ||
      file.size > limit ||
      !file.name.toLowerCase().endsWith(".pdf")
    )
      return bad();
    pdf = Buffer.from(await file.arrayBuffer());
    const source = pdf.toString("latin1");
    if (
      !source.startsWith("%PDF-") ||
      !source.trimEnd().endsWith("%%EOF") ||
      /\/(?:JavaScript|JS|Launch|EmbeddedFile|RichMedia|Encrypt)\b/i.test(
        source,
      )
    )
      return bad();
    try {
      if (!(await clean(pdf))) return bad();
    } catch {
      return fail(
        503,
        "File scanning is unavailable. Remove the CV to apply without it, or try later.",
      );
    }
  }
  try {
    if (await deliver(kind, parsed.data, pdf))
      return Response.json({ accepted: true }, { status: 201 });
  } catch {
    return offline();
  }
  return offline();
}
