import { find } from "@/content/routes";
import { company, legal } from "@/content/company";
import { origin, url } from "@/config/site";
import { articles } from "@/content/insights";
import type { Metadata } from "next";
export function meta(path: string): Metadata {
  const row = find(path);
  if (!row) return {};
  const title =
    path === "/"
      ? company + " | Engineering Intelligence"
      : row.name + " | " + company;
  return {
    title,
    description: row.description,
    alternates: origin ? { canonical: url(path) } : undefined,
    openGraph: {
      type: path.startsWith("/insights/") ? "article" : "website",
      title,
      description: row.description,
      siteName: company,
      ...(origin ? { url: url(path), images: [url("/brand/share.jpg")] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: row.description,
      ...(origin ? { images: [url("/brand/share.jpg")] } : {}),
    },
  };
}
export function Schema({ path }: { path: string }) {
  const org = {
    "@type": "Organization",
    name: legal,
    alternateName: "IGT",
    url: origin,
    logo: origin ? url("/brand/horizontal-light.png") : undefined,
  };
  const row = find(path);
  const article = articles.find((a) => a.href === path);
  const crumbs =
    path === "/"
      ? ["/"]
      : [
          "/",
          ...path
            .split("/")
            .slice(1)
            .map((_, i) =>
              path
                .split("/")
                .slice(0, i + 2)
                .join("/"),
            ),
        ];
  const graph: object[] = [
    org,
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: find(p).name,
        item: url(p),
      })),
    },
  ];
  if (path.startsWith("/capabilities/"))
    graph.push({
      "@type": "Service",
      name: row.name,
      description: row.description,
      provider: org,
    });
  if (article)
    graph.push({
      "@type": "Article",
      headline: article.name,
      datePublished: article.date,
      author: org,
      image: url("/images/" + article.image + ".webp"),
      description: row.description,
    });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replaceAll("<", "\\u003c"),
      }}
    />
  );
}
