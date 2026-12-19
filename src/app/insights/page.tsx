import { Section } from "@/components/sections/common";
import { InnerHero } from "@/components/ui/shared";
import { Articles } from "@/components/sections/articles";
import { meta, Schema } from "@/lib/seo";
const path = "/insights";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Insights"
        title="Engineering Perspectives."
        text="Short technical reads on the design choices behind infrastructure, public services and intelligent systems."
        image="control"
      />
      <Section label="Publication archive" title="All insights." theme="light">
        <Articles />
      </Section>
    </>
  );
}
