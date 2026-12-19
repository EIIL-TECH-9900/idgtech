import { Section, Life } from "@/components/sections/common";
import { InnerHero, CTA, List } from "@/components/ui/shared";
import { Flow } from "@/components/diagrams/flow";
import { solutions, institutions, models } from "@/content/lists.json";
import { meta, Schema } from "@/lib/seo";
import Enquiry from "@/components/forms/enquiry";
const path = "/government";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Government & public sector"
        title="Building Technology for Public Purpose."
        text="IGT seeks to participate in India’s government technology programmes, bringing networks, computing and citizen services into a single engineering plan."
        image="sector0"
        action={<CTA href="#enquiry">Discuss a Government Project</CTA>}
      />
      <Section
        label="Solution areas"
        title="From state networks to local service desks."
        theme="light"
      >
        <div className="split">
          <p>
            Consider a citizen service available at district offices. Its design
            must account for intermittent connectivity, the security of records,
            access for frontline staff and recovery at the data centre.
          </p>
          <p>
            Our approach joins these requirements in a common specification. A
            traceable acceptance test for each requirement gives technical teams
            and procurement officials a shared way to judge readiness.
          </p>
        </div>
        <List items={solutions} />
      </Section>
      <Section label="Public institutions" title="Who we aim to serve.">
        <List items={institutions} />
      </Section>
      <Section
        label="Procurement & delivery"
        title="A clear route from tender to handover."
        theme="carbon"
      >
        <p>
          We first review eligibility, tender conditions, site dependencies and
          any required OEM or consortium commitments. Each opportunity is
          subject to its own registrations, authorisations, approvals and award
          process.
        </p>
        <Flow
          steps={[
            "Requirement review",
            "Eligibility check",
            "Technical design",
            "Partner scope",
            "Site acceptance",
            "Service handover",
          ]}
        />
        <h3>Potential contracting models</h3>
        <p>
          The procuring authority sets the model. For supply packages we would
          define installation and commissioning responsibilities. Long-term
          concessions require separate agreements on financing, ownership,
          operations and transfer.
        </p>
        <List items={models} />
      </Section>
      <Life />
      <div id="enquiry">
        <Section label="Public sector" title="Government project enquiry.">
          <p>
            Share a public tender reference or a brief scope. Please exclude
            restricted documents and confidential procurement information.
          </p>
          <Enquiry kind="government" />
        </Section>
      </div>
    </>
  );
}
