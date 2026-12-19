import { Section } from "@/components/sections/common";
import { InnerHero, List, CTA } from "@/components/ui/shared";
import { vision, mission } from "@/content/company";
import { values } from "@/content/lists.json";
import { meta, Schema } from "@/lib/seo";
const path = "/company/vision";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Vision"
        title="Engineering for an Interconnected World."
        text={vision}
        image="orbit"
      />
      <Section label="Mission" title={mission} theme="light">
        <p>
          For a project team, that means asking how a design will behave during
          an outage, how it will accommodate growth and who can maintain it
          after handover.
        </p>
      </Section>
      <Section label="Values" title="What guides our decisions.">
        <List items={values} />
        <CTA href="/company">About IGT</CTA>
      </Section>
    </>
  );
}
