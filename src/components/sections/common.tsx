import { lifecycle } from "@/content/company";
import { research } from "@/content/lists.json";
import {
  Architecture,
  IndustryGrid,
  Pillars,
} from "../visualisations/explorers";
import { Title, List, CTA, Photo } from "../ui/shared";
export function Section({
  label,
  title,
  children,
  theme = "",
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
  theme?: string;
}) {
  return (
    <section className={"blockSpace " + theme}>
      <div className="wrap">
        <Title label={label}>{title}</Title>
        {children}
      </div>
    </section>
  );
}
export function Life() {
  return (
    <Section
      label="Integrated project delivery"
      title="From Architecture to Operations."
      theme="light"
    >
      <ol className="life">
        {lifecycle.map(([name, text], i) => (
          <li key={name}>
            <small>0{i + 1}</small>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
export function Stack() {
  return (
    <Section
      label="Architecture explorer"
      title="One Integrated Technology Ecosystem."
    >
      <Architecture />
    </Section>
  );
}
export function Grid() {
  return (
    <Section label="Industries" title="Technology Where It Matters.">
      <IndustryGrid />
    </Section>
  );
}
export function Explorer() {
  return (
    <Section label="Core capabilities" title="Technology Across Every Layer.">
      <Pillars />
      <CTA href="/capabilities#directory">All Capabilities</CTA>
    </Section>
  );
}
export function Research() {
  return (
    <Section
      label="Technology & innovation"
      title="Building Beyond the Present."
    >
      <div className="split">
        <div className="scene">
          <Photo
            id="silicon"
            alt="Illustrative close view of a microprocessor"
          />
        </div>
        <div>
          <p>
            We welcome research proposals in these areas. The first step is to
            define a question, a baseline and a way to evaluate a prototype.
            These are exploration priorities, separate from our project
            services.
          </p>
          <List items={research} />
        </div>
      </div>
    </Section>
  );
}
export function Feature({
  image,
  title,
  text,
  href,
  cta,
  flip = false,
}: {
  image: string;
  title: string;
  text: string;
  href: string;
  cta: string;
  flip?: boolean;
}) {
  return (
    <div className={"split feature " + (flip ? "flip" : "")}>
      <div className="scene">
        <Photo id={image} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
        <CTA href={href} outline>
          {cta}
        </CTA>
      </div>
    </div>
  );
}
