import { Section } from "@/components/sections/common";
import { InnerHero, CTA } from "@/components/ui/shared";
import { leadership } from "@/content/company";
import { meta, Schema } from "@/lib/seo";
const path = "/company/leadership";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Leadership"
        title="Accountability by Design."
        text="Our leadership priorities are to align technical decisions with public and enterprise needs, make responsibilities explicit and protect the integrity of procurement."
        image="sector2"
      />
      <Section
        label="Governance"
        title="Decisions that need an owner."
        theme="light"
      >
        <div className="split">
          <div>
            <h3>Technical direction</h3>
            <p>
              Architecture reviews should address service continuity, security,
              interoperability and the skills needed to maintain the system.
            </p>
          </div>
          <div>
            <h3>Commercial oversight</h3>
            <p>
              Before committing to a project, leadership must review
              qualifications, contractual obligations, partner responsibilities
              and delivery risks.
            </p>
          </div>
        </div>
        {leadership.map((p) => (
          <div key={p.name}>
            <h3>
              {p.name} · {p.role}
            </h3>
            <p>{p.bio}</p>
          </div>
        ))}
        <CTA href="/contact">Corporate Enquiries</CTA>
      </Section>
    </>
  );
}
