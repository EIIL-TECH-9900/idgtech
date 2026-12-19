import Hero from "@/components/sections/hero";
import {
  Section,
  Feature,
  Explorer,
  Grid,
  Research,
  Stack,
  Life,
} from "@/components/sections/common";
import { Articles } from "@/components/sections/articles";
import { CTA, Photo } from "@/components/ui/shared";
import { Final } from "@/components/layout/footer";
import { meta, Schema } from "@/lib/seo";
import Reveal from "@/components/animations/reveal";
export const metadata = meta("/");
export default function Home() {
  return (
    <>
      <Schema path="/" />
      <Hero />
      <div id="manifesto">
        <Section
          label="Inderdeep Global Technologies"
          title="The Future Is Built on Connected Systems."
          theme="light manifesto"
        >
          <p>
            A public service relies on the network at a district office, the
            data centre behind it and the decisions made with that data. A break
            in any one of them reaches the citizen.
          </p>
          <p>
            IGT brings infrastructure, intelligence and engineering into a
            single design process. Our aim is to build secure systems that can
            grow with the institutions they serve.
          </p>
          <CTA href="/company" outline>
            About IGT
          </CTA>
        </Section>
      </div>
      <Explorer />
      <Section
        label="Mission-critical technology"
        title="Designed for Complex Environments."
        theme="carbon"
      >
        <Feature
          image="control"
          title="A shared view of public safety"
          text="Command and control centres bring incident reports, intelligent surveillance and field communications together. The design must also account for who can view a feed, retain a record or escalate an alert."
          href="/industries/defence-public-safety"
          cta="Public Safety"
        />
        <Feature
          flip
          image="bridge"
          title="Networks that keep services moving"
          text="Transport, energy and industrial operations depend on critical networks across dispersed sites. Local controls, backup paths and cybersecurity operations help teams respond when a link goes down."
          href="/capabilities/systems-integration"
          cta="System Integration"
        />
      </Section>
      <section className="public blockSpace">
        <Photo id="sector0" />
        <div className="wrap">
          <div className="eyebrow">Government & Public Sector</div>
          <h2>Technology for Public Impact.</h2>
          <p>
            IGT aims to participate in government IT and ICT procurement, from
            state-wide networks and data centres to e-governance, education and
            healthcare platforms.
          </p>
          <p>
            Our focus includes smart city command centres, public safety, CCTV
            and intelligent video analytics, with cybersecurity built into the
            design.
          </p>
          <CTA href="/government">Explore Government Solutions</CTA>
        </div>
      </section>
      <Stack />
      <Grid />
      <Life />
      <Research />
      <Section
        label="Strategic partnerships"
        title="Progress Is an Integrated Effort."
        theme="carbon"
      >
        <div className="split">
          <p>
            We invite OEMs, global technology companies, national distributors
            and cloud providers to discuss joint opportunities with engineering
            organisations and system integrators.
          </p>
          <div>
            <p>
              Research institutions, academic teams and implementation partners
              can also propose a project or a technical trial.
            </p>
            <CTA href="/partnerships">Partner With IGT</CTA>
          </div>
        </div>
      </Section>
      <Section label="Insights" title="Engineering Perspectives." theme="light">
        <Articles home />
        <CTA href="/insights" outline>
          All Insights
        </CTA>
      </Section>
      <Final />
      <Reveal />
    </>
  );
}
