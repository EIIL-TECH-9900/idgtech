"use client";
import { ArrowRight, ArrowLeft, ArrowDown } from "lucide-react";
import { useState } from "react";
import { CTA, Photo } from "../ui/shared";
import { company } from "@/content/company";
const slides = [
  [
    "orbit",
    "Engineering the Systems",
    "That Power Tomorrow",
    "Inderdeep Global Technologies brings together intelligent technology, digital infrastructure and integrated engineering to address the evolving needs of governments, enterprises and critical infrastructure.",
    "Explore Our Capabilities",
    "/capabilities",
  ],
  [
    "compute",
    "Infrastructure for",
    "Critical Workloads",
    "Plan compute, networking, storage and facility systems together, from the first rack through ongoing operations.",
    "Explore Infrastructure",
    "/capabilities/data-centres",
  ],
  [
    "control",
    "Technology for",
    "Public Purpose",
    "Connect government networks, digital services and operational teams around the needs of citizens.",
    "Explore Government",
    "/government",
  ],
  [
    "bridge",
    "Engineering a",
    "Connected Future",
    "Bring equipment, engineering expertise and local implementation together for complex infrastructure projects.",
    "Explore Partnerships",
    "/partnerships",
  ],
];
export default function Hero() {
  const [n, set] = useState(0);
  const [image, line1, line2, description, cta, href] = slides[n];
  return (
    <section
      className="hero"
      aria-label="IGT overview"
      aria-roledescription="carousel"
    >
      <div className="backdrop" key={image}>
        {n === 0 ? (
          <picture>
            <source media="(max-width: 700px)" srcSet="/images/mobile.avif" />
            <img
              src="/images/orbit.webp"
              alt=""
              fetchPriority="high"
              width={1672}
              height={941}
              className="photo"
            />
          </picture>
        ) : (
          <Photo id={image} priority />
        )}
      </div>
      <div className="wrap heroBody" aria-live="polite">
        <div className="eyebrow">{company}</div>
        <div key={n} className={n === 0 ? "initialSlide" : "slideText"}>
          <h1>
            {line1} <br />
            {line2}
            <span>.</span>
          </h1>
          <p>{description}</p>
          <div className="actions">
            <CTA href={href}>{cta}</CTA>
            <CTA href="/contact" outline>
              Connect With IGT
            </CTA>
          </div>
        </div>
      </div>
      <div className="wrap heroFoot">
        <div className="slideNav">
          <button aria-label="Previous slide" onClick={() => set((n + 3) % 4)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next slide" onClick={() => set((n + 1) % 4)}>
            <ArrowRight />
          </button>
          <span>0{n + 1}</span>
          <div className="track">
            <div style={{ width: (n + 1) * 25 + "%" }} />
          </div>
          <span>04</span>
        </div>
        <a href="#manifesto" className="scrollCue mono">
          Scroll to explore <ArrowDown size={17} />
        </a>
      </div>
    </section>
  );
}
