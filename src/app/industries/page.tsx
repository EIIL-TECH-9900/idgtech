import { Section, Grid } from "@/components/sections/common";
import { InnerHero } from "@/components/ui/shared";
import { Matrix } from "@/components/visualisations/explorers";
import { Final } from "@/components/layout/footer";
import { meta, Schema } from "@/lib/seo";
const path = "/industries";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Industries"
        title="Engineering for the Operating Environment."
        text="A hospital, a railway and a power network each define continuity differently. Explore the technology choices behind twelve operating environments."
        image="bridge"
      />
      <Section
        label="Industry capability matrix"
        title="Find relevant capabilities."
        theme="light"
      >
        <Matrix />
      </Section>
      <Grid />
      <Final />
    </>
  );
}
