import { Explorer, Section, Life } from "@/components/sections/common";
import { InnerHero, Rows } from "@/components/ui/shared";
import { caps } from "@/content/capabilities";
import { Final } from "@/components/layout/footer";
import { meta, Schema } from "@/lib/seo";
const path = "/capabilities";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Capabilities"
        title="From Physical Infrastructure to Digital Intelligence."
        text="Explore IGT’s approach to compute, networks, applications and the teams that operate them."
        image="compute"
      />
      <Explorer />
      <div id="directory">
        <Section
          label="Capability directory"
          title="Areas of work."
          theme="light"
        >
          {["Project focus", "Development area", "Strategic exploration"].map(
            (status) => (
              <div className="directory" key={status}>
                <h3>{status}</h3>
                <Rows items={caps.filter((x) => x.status === status)} />
              </div>
            ),
          )}
        </Section>
      </div>
      <Life />
      <Final />
    </>
  );
}
