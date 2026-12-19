import { notFound } from "next/navigation";
import { caps } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { meta, Schema } from "@/lib/seo";
import { InnerHero, CTA, Rows } from "@/components/ui/shared";
import { Section } from "@/components/sections/common";
import { Final } from "@/components/layout/footer";
export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  return meta("/industries/" + (await params).slug);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = industries.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <>
      <Schema path={c.href} />
      <InnerHero
        label="Industries"
        title={c.name}
        text={c.description}
        image={c.image}
        action={
          slug === "government" ? (
            <CTA href="/government">Government Solutions</CTA>
          ) : (
            <CTA href="/contact">Discuss a Project</CTA>
          )
        }
      />
      <Section
        label="Example application"
        title="An engineering starting point."
        theme="light"
      >
        <div className="split">
          <div>
            <h3>{c.scenario}</h3>
            <p>
              Scope depends on the commissioning organisation’s requirements and
              applicable permissions. Regulated work is subject to the necessary
              licences and approvals.
            </p>
          </div>
          <Rows items={c.ids.map((i) => caps[i])} />
        </div>
      </Section>
      <Section label="Industry directory" title="Related sectors.">
        <Rows
          items={industries
            .filter((x) => x !== c && x.ids.some((j) => c.ids.includes(j)))
            .slice(0, 3)}
        />
        <CTA href="/industries">All Industries</CTA>
      </Section>
      <Final />
    </>
  );
}
