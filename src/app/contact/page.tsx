import { Section } from "@/components/sections/common";
import { InnerHero, Rows } from "@/components/ui/shared";
import { pages } from "@/content/routes";
import { caps } from "@/content/capabilities";
import { meta, Schema } from "@/lib/seo";
import Enquiry from "@/components/forms/enquiry";
const path = "/contact";
export const metadata = meta(path);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const { subject } = await searchParams;
  return (
    <>
      <Schema path={path} />
      <InnerHero
        label="Contact"
        title="Let’s Build What Comes Next."
        text="Connect with Inderdeep Global Technologies to explore technology solutions, infrastructure projects and strategic partnerships."
        image="bridge"
      />
      <Section label="Connect with IGT" title="Start a conversation.">
        <p>
          Tell us about your organisation, the systems involved and the outcome
          you need. Please leave out confidential or restricted information.
        </p>
        <Enquiry
          kind="general"
          subject={caps.find((c) => c.slug === subject)?.name}
        />
      </Section>
      <Section
        label="Specialist enquiries"
        title="Other ways to connect."
        theme="light"
      >
        <Rows items={[pages[6], pages[8], pages[10]]} />
      </Section>
    </>
  );
}
