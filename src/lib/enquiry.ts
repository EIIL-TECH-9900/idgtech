import { z } from "zod";
import { partners } from "@/content/lists.json";
export const kinds = ["general", "government", "partner", "career"] as const;
export type Kind = (typeof kinds)[number];
export const limit = 2 * 1024 * 1024;
const short = z
  .string()
  .trim()
  .min(2, "Enter at least two characters.")
  .max(140)
  .regex(/^[^\r\n<>]+$/, "Enter plain text on one line.");
const fields = {
  name: short,
  email: z.email().max(254),
  phone: z
    .string()
    .regex(
      /^(?=(?:\D*\d){7,})[+\d() .-]{7,24}$/,
      "Enter a phone number with area code.",
    ),
  company: short,
  subject: short,
  designation: short,
  website: z.url({ protocol: /^https?$/ }).max(300),
  category: short,
  partnership: z.enum(partners),
  coverage: short,
  message: z
    .string()
    .trim()
    .min(15, "Include at least 15 characters.")
    .max(4000),
  consent: z.literal("yes"),
  fax: z.string().max(0).optional(),
};
const {
  name,
  email,
  phone,
  company,
  subject,
  designation,
  website,
  category,
  partnership,
  coverage,
  message,
  consent,
  fax,
} = fields;
const base = {
  name,
  email,
  phone: phone.or(z.literal("")).optional(),
  message,
  consent,
  fax,
};
export const schemas = {
  general: z.object({
    ...base,
    company: company.or(z.literal("")).optional(),
    subject,
  }),
  government: z.object({ ...base, company, designation, subject }),
  partner: z.object({
    ...base,
    company,
    designation,
    phone,
    website,
    category,
    partnership,
    coverage,
  }),
  career: z.object({ ...base, subject }),
};
export const names = {
  name: "Contact person",
  email: "Email address",
  phone: "Phone number",
  company: "Organisation",
  subject: "Subject",
  designation: "Designation",
  website: "Website",
  category: "Product or technology category",
  partnership: "Partnership type",
  coverage: "Geographic coverage",
  message: "Message",
};
export type Key = keyof typeof names;
export const order: Record<Kind, Key[]> = {
  general: ["name", "email", "company", "phone", "subject"],
  government: ["company", "name", "designation", "email", "phone", "subject"],
  partner: [
    "company",
    "name",
    "designation",
    "email",
    "phone",
    "website",
    "category",
    "partnership",
    "coverage",
  ],
  career: ["name", "email", "phone", "subject"],
};
