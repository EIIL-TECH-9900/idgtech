import { Section } from "@/components/sections/common";
import { InnerHero, Rows } from "@/components/ui/shared";
import { pages } from "@/content/routes";
import { caps } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { articles } from "@/content/insights";
import { meta, Schema } from "@/lib/seo";
const path = "/sitemap";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Website directory"
        title="Sitemap"
        text="Browse IGT by organisation, technical discipline, sector or article."
        image="orbit"
      />
      {[pages, caps, industries, articles].map((group, i) => (
        <Section
          key={i}
          label={"Index / 0" + (i + 1)}
          title={["Website", "Capabilities", "Industries", "Insights"][i]}
        >
          <Rows items={group} />
        </Section>
      ))}
    </>
  );
}
