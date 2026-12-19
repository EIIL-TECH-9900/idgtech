import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "./button";
export function CTA({
  href,
  children,
  outline = false,
}: {
  href: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <Button asChild variant={outline ? "outline" : "default"}>
      <Link prefetch={false} href={href}>
        {children}
        {outline ? <ArrowUpRight /> : <ArrowRight />}
      </Link>
    </Button>
  );
}
export function Logo() {
  return (
    <Link href="/" aria-label="IGT home" className="logo">
      <Image
        unoptimized
        priority
        src="/brand/horizontal-dark.svg"
        width={112}
        height={40}
        alt="IGT"
      />
    </Link>
  );
}
export function Photo({
  id,
  alt = "",
  priority = false,
}: {
  id: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <Image
      className="photo"
      alt={alt}
      fill
      priority={priority}
      unoptimized
      src={"/images/" + id + ".webp"}
    />
  );
}
export function Title({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="sectionTitle">
      <div className="eyebrow">{label}</div>
      <h2>{children}</h2>
    </div>
  );
}
export function Rows({ items }: { items: { href: string; name: string }[] }) {
  return (
    <div className="rows">
      {items.map((x) => (
        <Link key={x.href} href={x.href}>
          {x.name}
          <ArrowUpRight />
        </Link>
      ))}
    </div>
  );
}
export function List({ items }: { items: string[] }) {
  return (
    <ul className="list">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
export function InnerHero({
  label,
  title,
  text,
  image,
  action,
}: {
  label: string;
  title: string;
  text: string;
  image: string;
  action?: React.ReactNode;
}) {
  return (
    <section className="innerHero">
      <Photo id={image} priority />
      <div className="wrap">
        <div className="eyebrow">{label}</div>
        <h1>{title}</h1>
        <p>{text}</p>
        {action}
      </div>
    </section>
  );
}
