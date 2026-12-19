import { InnerHero, CTA } from "@/components/ui/shared";
export default function NotFound() {
  return (
    <InnerHero
      title="Page not found."
      label="Error 404"
      text="Use the directory to find a service, industry or article."
      image="orbit"
      action={<CTA href="/sitemap">View Sitemap</CTA>}
    />
  );
}
