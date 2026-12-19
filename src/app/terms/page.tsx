import { InnerHero, CTA } from "@/components/ui/shared";
import { meta, Schema } from "@/lib/seo";
const path = "/terms";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Website information"
        title="Terms of Use"
        text="Inderdeep Global Technologies Private Limited"
        image="orbit"
      />
      <div className="light blockSpace">
        <div className="wrap prose">
          <h2>Website information</h2>
          <p>
            Inderdeep Global Technologies Private Limited provides these
            materials for general information. A project requires a separate
            written agreement covering scope, qualifications, timing and price.
          </p>
          <h2>Illustrations and availability</h2>
          <p>
            Imagery and system diagrams are conceptual. They do not document
            company facilities or completed deployments. Research interests and
            potential partnerships describe areas for discussion. Regulated
            activities are subject to applicable laws, licences, registrations
            and approvals.
          </p>
          <h2>Use of material</h2>
          <p>
            You may share links and refer to these pages for evaluation. Please
            request permission before reusing brand artwork in public materials
            or representing an affiliation with IGT.
          </p>
          <h2>Acceptable use</h2>
          <p>
            Submit accurate information that you are entitled to share. Do not
            upload malicious files, confidential procurement material or content
            that interferes with the operation of this site.
          </p>
          <CTA href="/contact">Contact IGT</CTA>
        </div>
      </div>
    </>
  );
}
