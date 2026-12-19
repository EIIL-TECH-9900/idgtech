import { Section } from "@/components/sections/common";
import { InnerHero, List, Rows, CTA } from "@/components/ui/shared";
import { legal, vision, mission, resources } from "@/content/company";
import { pages } from "@/content/routes";
import { values } from "@/content/lists.json";
import { Final } from "@/components/layout/footer";
import { meta, Schema } from "@/lib/seo";
const path = "/company";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="About IGT"
        title="Engineering Intelligence. Building Tomorrow."
        text={
          legal +
          " is a new technology and engineering venture focused on digital infrastructure and system integration for governments, enterprises and critical infrastructure organisations in India."
        }
        image="bridge"
      />
      <Section
        label="Strategic direction"
        title="Connect design decisions to daily operations."
        theme="light"
      >
        <div className="split">
          <p>
            We start with the people who will run the service. Their working
            conditions shape equipment choices, network design, software
            interfaces and the support model.
          </p>
          <p>
            Our initial focus is on project engineering, procurement
            coordination and integration. Over time we aim to extend that work
            through applied research and collaboration with industry and
            academic institutions.
          </p>
        </div>
        <CTA href="/capabilities" outline>
          Explore Capabilities
        </CTA>
      </Section>
      <Section label="Purpose" title="Vision and mission.">
        <div className="split">
          <p>{vision}</p>
          <p>{mission}</p>
        </div>
        <List items={values} />
        <Rows items={[pages[2], pages[3]]} />
      </Section>
      <Section
        label="Corporate governance"
        title="Responsibility across the lifecycle."
        theme="carbon"
      >
        <div className="principles">
          <div>
            <h3>Accountability</h3>
            <p>
              Record decision owners, commercial commitments and conflicts of
              interest before agreeing to a scope of work.
            </p>
          </div>
          <div>
            <h3>Quality</h3>
            <p>
              Trace each requirement to a test, retain commissioning evidence
              and record exceptions for follow-up.
            </p>
          </div>
          <div>
            <h3>Responsible technology</h3>
            <p>
              Limit data collection, define access rights and keep a person
              accountable for consequential decisions.
            </p>
          </div>
          <div>
            <h3>Sustainability</h3>
            <p>
              Consider energy use, repairability and supported life when
              comparing equipment. Plan authorised recovery routes before
              retirement.
            </p>
          </div>
        </div>
      </Section>
      {resources.length > 0 && (
        <div id="resources">
          <Section label="Verified materials" title="Corporate resources.">
            {resources.map((r) => (
              <a className="btn" key={r.url} href={r.url} download>
                {r.kind} / {r.title}
              </a>
            ))}
          </Section>
        </div>
      )}
      <Final />
    </>
  );
}
