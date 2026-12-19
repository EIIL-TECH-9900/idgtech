"use client";
import { useState } from "react";
import { articles } from "@/content/insights";
import { categories } from "@/content/lists.json";
import { Photo } from "../ui/shared";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function ArticleMeta({
  article: a,
}: {
  article: (typeof articles)[number];
}) {
  return (
    <div className="byline mono">
      {a.category} <span>/</span>{" "}
      <time dateTime={a.date}>
        {new Date(a.date).toLocaleDateString("en-GB", {
          dateStyle: "medium",
          timeZone: "UTC",
        })}
      </time>{" "}
      <span>/</span> {a.minutes} min read
    </div>
  );
}
export function Articles({ home = false }: { home?: boolean }) {
  const [filter, set] = useState("All");
  const list = home
    ? articles.slice(0, 3)
    : articles.filter((a) => filter === "All" || a.category === filter);
  return (
    <>
      {!home && (
        <div className="filters">
          {["All", ...categories].map((x) => (
            <button key={x} onClick={() => set(x)} aria-pressed={filter === x}>
              {x}
            </button>
          ))}
        </div>
      )}
      <div className="articles">
        {list.map((a) => (
          <Link href={a.href} key={a.href}>
            <div className="articlePhoto">
              <Photo id={a.image} />
            </div>
            <ArticleMeta article={a} />
            <h3>
              {a.name}
              <ArrowUpRight />
            </h3>
            <p>{a.description}</p>
          </Link>
        ))}
      </div>
      {!list.length && (
        <p role="status">No corporate announcements have been published.</p>
      )}
    </>
  );
}
