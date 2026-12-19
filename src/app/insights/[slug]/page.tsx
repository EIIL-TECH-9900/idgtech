import { notFound } from "next/navigation";
import { articles } from "@/content/insights";
import { meta, Schema } from "@/lib/seo";
import { InnerHero, CTA } from "@/components/ui/shared";
import { ArticleMeta } from "@/components/sections/articles";
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  return meta("/insights/" + (await params).slug);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <article>
      <Schema path={a.href} />
      <InnerHero
        label="Insights"
        title={a.name}
        text={a.description}
        image={a.image}
      />
      <div className="light blockSpace">
        <div className="wrap prose">
          <ArticleMeta article={a} />
          {a.blocks.map((block) => {
            const [title, text] = block.split("|");
            return (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            );
          })}
          <CTA href="/insights">All Insights</CTA>
        </div>
      </div>
    </article>
  );
}
