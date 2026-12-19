"use client";
import { Search, Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Logo } from "../ui/shared";
import { Button } from "../ui/button";
type Row = { name: string; href: string; description: string };
export default function Header({ index }: { index: Row[] }) {
  const ref = useRef<HTMLElement>(null),
    dialog = useRef<HTMLDialogElement>(null),
    menu = useRef<HTMLButtonElement>(null);
  const [solid, solidify] = useState(false);
  const [mobile, setMobile] = useState(false),
    [query, setQuery] = useState("");
  function close() {
    ref.current?.querySelectorAll("details").forEach((d) => (d.open = false));
    setMobile(false);
    dialog.current?.close();
  }
  useEffect(() => {
    const scroll = () => solidify(window.scrollY > 24);
    function away(e: Event) {
      if (!ref.current?.contains(e.target as Node)) close();
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape" && !dialog.current?.open) {
        const open = ref.current?.querySelector("details[open]");
        if (open) {
          open.querySelector("summary")?.focus();
          open.removeAttribute("open");
        } else {
          if (ref.current?.classList.contains("mobile")) menu.current?.focus();
          close();
        }
      }
    }
    scroll();
    window.addEventListener("scroll", scroll);
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", key);
    };
  }, []);
  const results = !query.trim()
    ? index.slice(4, 10)
    : index.filter((p) =>
        query
          .trim()
          .toLowerCase()
          .split(/\s+/)
          .every((word) =>
            (p.name + " " + p.description).toLowerCase().includes(word),
          ),
      );
  return (
    <header
      ref={ref}
      className={mobile ? "mobile" : solid ? "solid" : ""}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="navBar">
        <Logo />
        <nav id="navigation" aria-label="Main">
          {[
            "/company",
            "/capabilities",
            "/industries",
            "/government",
            "/technology",
            "/partnerships",
            "/insights",
          ].map((path, i) => {
            const name =
              i === 0 ? "Company" : index.find((x) => x.href === path)!.name;
            if (i > 2)
              return (
                <Link prefetch={false} href={path} key={path}>
                  {name}
                </Link>
              );
            const options = index.filter(
              (x) =>
                x.href.startsWith(path + "/") ||
                (i === 0 && x.href === "/careers"),
            );
            return (
              <details key={path} name="nav">
                <summary>
                  {name}
                  <ChevronDown size={13} />
                </summary>
                <div className="mega">
                  <Link className="overview" href={path}>
                    {i === 0 ? "About Us" : "All " + name}
                    <ArrowUpRight />
                  </Link>
                  <div className="megaGrid">
                    {options.map((x) => (
                      <Link key={x.href} href={x.href}>
                        {x.name}
                        <ArrowUpRight size={16} />
                      </Link>
                    ))}
                  </div>
                </div>
              </details>
            );
          })}
        </nav>
        <div className="navActions">
          <button
            className="icon"
            aria-label="Search website"
            onClick={() => {
              close();
              setQuery("");
              dialog.current?.showModal();
            }}
          >
            <Search size={20} />
          </button>
          <Button asChild variant="white">
            <Link prefetch={false} href="/contact">
              Connect With IGT <ArrowUpRight />
            </Link>
          </Button>
          <button
            ref={menu}
            className="burger icon"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            aria-controls="navigation"
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <dialog ref={dialog} aria-label="Search website">
        <div className="searchBox">
          <Search />
          <input
            aria-label="Search"
            autoFocus
            placeholder="Search IGT"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="icon" aria-label="Close search" onClick={close}>
            <X />
          </button>
        </div>
        <div className="searchList">
          <div className="mono" aria-live="polite">
            {query.trim() ? results.length + " results" : "Suggested pages"}
          </div>
          {results.map((x) => (
            <Link prefetch={false} href={x.href} key={x.href}>
              {x.name}
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </dialog>
    </header>
  );
}
