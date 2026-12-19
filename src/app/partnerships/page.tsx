import { Section } from "@/components/sections/common";
import { InnerHero, List, CTA } from "@/components/ui/shared";
import { partners } from "@/content/lists.json";
import { meta, Schema } from "@/lib/seo";
import Enquiry from "@/components/forms/enquiry";
const path = "/partnerships";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="OEM & strategic partnerships"
        title="Build With Us. Scale With Us."
        image="sector2"
        text="We invite equipment manufacturers, distributors, cloud providers and engineering teams to explore government, enterprise and infrastructure opportunities."
        action={<CTA href="#enquiry">Partner With IGT</CTA>}
      />
      <Section
        label="Partnership models"
        title="Define the work together."
        theme="light"
      >
        <div className="split">
          <p>
            For an OEM or distributor, we start with the product category,
            territory, support model and documentation needed for a specific
            opportunity.
          </p>
          <p>
            For a consortium or implementation team, we map work packages to
            named responsibilities. The proposal should cover technical
            interfaces, acceptance evidence and who supports the system after
            commissioning.
          </p>
        </div>
        <List items={partners} />
      </Section>
      <div id="enquiry">
        <Section label="Partner relations" title="Partnership enquiry.">
          <Enquiry kind="partner" />
        </Section>
      </div>
    </>
  );
}
