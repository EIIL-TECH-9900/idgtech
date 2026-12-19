import { z } from "zod";
const raw = process.env.SITE_URL;
export const origin = raw
  ? z
      .url({ protocol: /^https?$/ })
      .refine(
        (value) => new URL(value).origin === value.replace(/\/$/, ""),
        "Use a bare site origin",
      )
      .parse(raw)
      .replace(/\/$/, "")
  : undefined;
export const url = (path: string) => (origin ? origin + path : path);
