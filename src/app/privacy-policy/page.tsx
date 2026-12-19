import { InnerHero, CTA } from "@/components/ui/shared";
import { meta, Schema } from "@/lib/seo";
const path = "/privacy-policy";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Website information"
        title="Privacy Policy"
        text="Inderdeep Global Technologies Private Limited"
        image="orbit"
      />
      <div className="light blockSpace">
        <div className="wrap prose">
          <h2>What you provide</h2>
          <p>
            Inderdeep Global Technologies Private Limited uses your name,
            contact details, organisation and message to evaluate and respond to
            enquiries. For recruitment we use the experience you describe and
            any CV you choose to attach.
          </p>
          <h2>Processing and delivery</h2>
          <p>
            The website checks consent and validates each form. Configured
            hosting, database, file scanning and email providers may process
            submissions on our behalf. A temporary request counter helps limit
            abuse. Site search runs in your browser. This site does not use
            advertising cookies.
          </p>
          <h2>Your choices</h2>
          <p>
            You can omit optional fields and apply without a CV. To ask about
            access, correction, deletion or withdrawal of consent, send a
            privacy enquiry using the contact form and the same email address.
            Please do not submit identification documents.
          </p>
          <h2>Retention</h2>
          <p>
            We intend to keep records only for the time needed to handle the
            enquiry, manage relevant follow-up and meet applicable recordkeeping
            obligations.
          </p>
          <CTA href="/contact">Contact IGT</CTA>
        </div>
      </div>
    </>
  );
}
