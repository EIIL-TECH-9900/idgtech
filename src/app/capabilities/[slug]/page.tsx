import { notFound } from "next/navigation";
import { caps } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { meta, Schema } from "@/lib/seo";
import { InnerHero, CTA, Rows, List } from "@/components/ui/shared";
import { Section, Life } from "@/components/sections/common";
import { Flow } from "@/components/diagrams/flow";
export function generateStaticParams() {
  return caps.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  return meta("/capabilities/" + (await params).slug);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = caps.find((x) => x.slug === slug);
  if (!c) notFound();
  const action = <CTA href={"/contact?subject=" + slug}>Discuss a Project</CTA>;
  return (
    <>
      <Schema path={c.href} />
      <InnerHero
        label={c.name}
        title={c.heading}
        text={c.description}
        image={c.image}
        action={action}
      />
      <Section label={c.status} title={c.name} theme="light">
        <p>
          Potential project scope is agreed after technical assessment.
          Specialised work depends on partner capacity, site conditions and
          applicable licences, registrations and approvals.
        </p>
        <List items={c.scope} />
      </Section>
      <Section
        label="Illustrative architecture"
        title="How the components connect."
      >
        <Flow steps={c.flow} />
      </Section>
      <Section
        label="Applications"
        title="Where this approach fits."
        theme="carbon"
      >
        <div className="split">
          <List items={c.uses} />
          <Rows
            items={industries.filter((x) => x.ids.includes(caps.indexOf(c)))}
          />
        </div>
      </Section>
      <Life />
      <Section label="Related capabilities" title="Continue exploring.">
        <Rows items={c.related.map((i) => caps[i])} />
        {action}
      </Section>
    </>
  );
}
