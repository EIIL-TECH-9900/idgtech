import EmbeddedPostgres from "embedded-postgres";
import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import fs from "node:fs";
const password = randomUUID();
const pg = new EmbeddedPostgres({
  databaseDir: tmpdir() + "/igt-" + randomUUID(),
  user: "postgres",
  password,
  port: 55127,
  persistent: false,
  autoRehydrateSymlinks: true,
  authMethod: "scram-sha-256",
  onLog: () => {},
});
await pg.initialise();
await pg.start();
const client = pg.getPgClient();
await client.connect();
await client.query(fs.readFileSync("db/schema.sql", "utf8"));
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "localhost",
    "--port",
    "3200",
  ],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      SITE_URL: "http://localhost:3200",
      DATABASE_URL:
        "postgresql://postgres:" + password + "@127.0.0.1:55127/postgres",
      TRUST_PROXY: "true",
      RESEND_API_KEY: "",
      MAIL_FROM: "",
      ENQUIRY_TO: "",
    },
  },
);
async function stop() {
  console.log(
    (await client.query("select kind,count(*) from enquiries group by kind"))
      .rows,
  );
  server.kill();
  await client.end();
  await pg.stop();
  process.exit();
}
process.stdin.on("data", stop);
process.on("SIGINT", stop);
server.on("exit", () => {
  if (!server.killed) stop();
});
