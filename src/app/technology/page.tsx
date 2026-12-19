import { Section, Research, Stack } from "@/components/sections/common";
import { InnerHero } from "@/components/ui/shared";
import { Network } from "@/components/visualisations/explorers";
import { Final } from "@/components/layout/footer";
import { meta, Schema } from "@/lib/seo";
const path = "/technology";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Technology & innovation"
        title="Intelligence at Infrastructure Scale."
        text="Follow a signal from a field device to an operational decision. Each connection changes what the system can see, how quickly it can respond and who can act."
        image="silicon"
      />
      <Section
        label="Interactive network"
        title="Explore the connections."
        theme="carbon"
      >
        <Network />
      </Section>
      <Stack />
      <Research />
      <Final />
    </>
  );
}
