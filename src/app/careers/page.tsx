import { Section } from "@/components/sections/common";
import { InnerHero, List } from "@/components/ui/shared";
import { meta, Schema } from "@/lib/seo";
import Enquiry from "@/components/forms/enquiry";
const path = "/careers";
export const metadata = meta(path);
export default function Page() {
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Careers"
        title="Work on Systems People Depend On."
        text="We welcome expressions of interest from engineers, project managers and technology specialists who want to work across physical infrastructure and digital services."
        image="compute"
      />
      <Section
        label="Areas of interest"
        title="Where your experience could fit."
        theme="light"
      >
        <List
          items={[
            "Network and data centre engineering",
            "Data platforms and applications",
            "Security and service operations",
            "Project delivery and procurement",
            "Field installation and maintenance",
            "Technical education and training",
          ]}
        />
      </Section>
      <Section label="Careers" title="Register your interest.">
        <p>
          This is an open expression of interest. Please describe a technical
          decision you worked on, the constraints you faced and what you
          learned. Leave identity documents and sensitive personal data out of
          your application.
        </p>
        <Enquiry kind="career" />
      </Section>
    </>
  );
}
