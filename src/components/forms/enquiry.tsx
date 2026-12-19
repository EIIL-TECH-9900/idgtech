"use client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import { partners } from "@/content/lists.json";
import {
  schemas,
  names,
  order,
  limit,
  type Kind,
  type Key,
} from "@/lib/enquiry";
type Fields = Partial<Record<Key, string>> & {
  consent: string;
  fax?: string;
  resume?: FileList;
};
export default function Enquiry({
  kind,
  subject = "",
}: {
  kind: Kind;
  subject?: string;
}) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Fields>({ defaultValues: subject ? { subject } : {} });
  const [sent, done] = useState(false);
  const labels = {
    ...names,
    ...(kind === "partner"
      ? { email: "Corporate email", company: "Company name" }
      : kind === "career"
        ? { subject: "Area of interest", name: "Full name" }
        : kind === "government"
          ? {
              company: "Department or institution",
              subject: "Project or tender reference",
            }
          : {}),
  };
  const submit = handleSubmit(async (data) => {
    const parsed = schemas[kind].safeParse(data);
    if (!parsed.success) {
      for (const e of parsed.error.issues)
        setError(e.path[0] as keyof Fields, { message: e.message });
      return;
    }
    const file = data.resume?.[0];
    if (file && (file.size > limit || file.type !== "application/pdf")) {
      setError("resume", { message: "Choose a PDF up to 2 MB." });
      return;
    }
    const body = new FormData();
    for (const [k, v] of Object.entries(parsed.data))
      if (v) body.append(k, String(v));
    if (file) body.set("resume", file);
    try {
      const response = await fetch("/api/enquiry/" + kind, {
        method: "POST",
        body,
      });
      const result = await response.json();
      if (response.ok && result.accepted) {
        done(true);
        return;
      }
      setError("root", {
        message: result.error || "Unable to send. Please try again.",
      });
    } catch {
      setError("root", {
        message: "Delivery could not be confirmed. Check your connection.",
      });
    }
  });
  if (sent)
    return (
      <p role="status">
        Thank you. Your {kind === "career" ? "application" : "enquiry"} has been
        received.
      </p>
    );
  return (
    <form
      onSubmit={submit}
      method="post"
      action={"/api/enquiry/" + kind}
      encType="multipart/form-data"
    >
      <input
        {...register("fax")}
        tabIndex={-1}
        autoComplete="off"
        hidden
        aria-label="Leave blank"
      />
      {order[kind].map((k) => {
        const required = !(
          (k === "phone" && kind !== "partner") ||
          (k === "company" && kind === "general")
        );
        return (
          <label key={k}>
            {labels[k]}
            {required ? "" : " (optional)"}
            {k === "partnership" ? (
              <select required {...register(k)} defaultValue="">
                <option value="" disabled>
                  Select a type
                </option>
                {partners.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            ) : (
              <input
                type={
                  k === "email"
                    ? "email"
                    : k === "website"
                      ? "url"
                      : k === "phone"
                        ? "tel"
                        : "text"
                }
                required={required}
                maxLength={k === "website" ? 300 : k === "email" ? 254 : 140}
                {...register(k)}
              />
            )}
            <span role="alert">{errors[k]?.message}</span>
          </label>
        );
      })}
      <label className="wide">
        Message
        <textarea
          required
          rows={5}
          minLength={15}
          maxLength={4000}
          {...register("message")}
        />
        <span role="alert">{errors.message?.message}</span>
      </label>
      {kind === "career" && (
        <label className="wide">
          CV (PDF up to 2 MB, optional)
          <input
            type="file"
            accept=".pdf,application/pdf"
            {...register("resume")}
          />
          <span role="alert">{errors.resume?.message}</span>
        </label>
      )}
      <label className="wide check">
        <input type="checkbox" required value="yes" {...register("consent")} />
        <span>
          I consent to IGT using my details to respond to this{" "}
          {kind === "career" ? "application" : "enquiry"} as described in the{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </span>
      </label>
      <div className="wide" role="alert">
        {errors.root?.message}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting
          ? "Sending…"
          : kind === "career"
            ? "Submit Application"
            : "Send Enquiry"}
      </Button>
    </form>
  );
}
