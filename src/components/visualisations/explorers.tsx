"use client";
import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { caps } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { layers, pillars } from "@/content/lists.json";
import { Photo, List, Rows } from "../ui/shared";
import Link from "next/link";
const sequence = Array.from({ length: 7 }, (_, i) => i);
function Blueprint({ n }: { n: number }) {
  return (
    <svg
      viewBox="0 0 360 210"
      aria-hidden="true"
      className="blueprint"
      fill="none"
      stroke="currentColor"
    >
      {sequence.map((i) => {
        const x = 48 + i * 44,
          y = [
            105,
            55 + (i % 2) * 100,
            48 + i * 18,
            105 + 45 * Math.sin(i * 2),
          ][n];
        return (
          <g key={i}>
            <path strokeDasharray="3 4" d={"M" + x + " 20V190"} opacity=".55" />
            <path
              d={"M48 105 L" + x + " " + y + "L312 105 M180 105L" + x + " " + y}
            />
            {n === 0 ? (
              <path
                d={
                  "M" +
                  (x - 17) +
                  " 60h34v90h-34z m0 18h34m-34 18h34m-34 18h34m-34 18h34"
                }
                fill="#08090b"
              />
            ) : (
              <circle cx={x} cy={y} r={i === 3 ? 14 : 6} fill="#397dff" />
            )}
          </g>
        );
      })}
    </svg>
  );
}
export function Pillars() {
  const [n, set] = useState(0);
  return (
    <div className="pillars">
      {pillars.map((p, i) => (
        <div key={p.name} className={"pillar " + (i === n ? "chosen" : "")}>
          <button
            aria-expanded={n === i}
            aria-controls={"pillar" + i}
            onClick={() => set(n === i ? -1 : i)}
          >
            <small>0{i + 1}</small>
            {p.name}
            {i === n ? <Minus /> : <Plus />}
          </button>
          <div id={"pillar" + i} className="pillarBody">
            <List items={p.areas} />
            <Rows items={p.caps.map((id) => caps[id])} />
            <div className="pillarArt">
              <Photo id={p.image} />
              <Blueprint n={i} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
const explanations = [
  "Physical assets generate signals and provide the compute and storage that upper layers use.",
  "Network paths and documented interfaces carry signals to a shared data platform.",
  "Pipelines align timestamps and locations so models can identify patterns for review.",
  "Service teams use the resulting information to assign work and track decisions.",
  "Access policies, monitoring and incident response span every layer. Operational findings feed back into design.",
];
export function Architecture() {
  const [n, set] = useState(0);
  return (
    <div className="architecture">
      <svg
        viewBox="0 0 540 515"
        className="stack"
        aria-label="Five connected technology layers"
        role="group"
      >
        <defs>
          <pattern
            id="dots"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="10" cy="10" r="1" fill="#778da8" />
          </pattern>
          <linearGradient id="plane" x2="1" y2=".5">
            <stop stopColor="#184aa5" />
            <stop offset="1" stopColor="#397dff" />
          </linearGradient>
        </defs>
        <rect width="540" height="515" fill="url(#dots)" opacity=".35" />
        {[85, 270, 455].map((x) => (
          <path
            key={x}
            stroke="#7894be"
            strokeDasharray="4 5"
            d={"M" + x + " 35v440"}
          />
        ))}
        {layers.map((l, i) => (
          <g
            key={l.name}
            role="button"
            tabIndex={0}
            aria-label={"0" + (i + 1) + " " + l.name}
            aria-pressed={i === n}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              if (["Enter", " "].includes(e.key)) {
                e.preventDefault();
                set(i);
              }
            }}
            className="layer"
            transform={"translate(270 " + (402 - i * 74) + ")"}
          >
            <g stroke={i === n ? "#a5d4ff" : "#7490b5"} strokeLinejoin="round">
              <path
                d="M-200 0v13L0 99l200-86V0"
                fill={i === n ? "#0d409a" : "#0d1a30"}
              />
              <path
                d="M-200 0 0-86 200 0 0 86Z"
                fill={i === n ? "url(#plane)" : "#112037"}
                fillOpacity=".94"
              />
              <g transform="matrix(1 .43 -1 .43 0 -86)" opacity=".62">
                {sequence.map((k) => (
                  <path
                    key={k}
                    d={"M0 " + k * 33.33 + "h200M" + k * 33.33 + " 0v200"}
                  />
                ))}
              </g>
              {sequence.slice(0, 5).map((k) => (
                <g
                  key={k}
                  transform={
                    "translate(" + (k - 2) * 50 + " " + (k % 2 ? 13 : -13) + ")"
                  }
                >
                  <path
                    d="M-16 0v-10L0-17l16 7V0L0 7Z"
                    fill={i === n ? "#91bfff" : "#284265"}
                  />
                  <path d="M-16-10 0-3l16-7M0-3V7" fill="none" />
                </g>
              ))}
              <path d="M200 0h28" />
              <circle cx="200" r="4" fill="white" />
            </g>
            <text x="235" y="5" fill="white" fontSize="14">
              0{i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="layerList">
        {layers.map((l, i) => (
          <div className={"layerRow " + (n === i ? "chosen" : "")} key={l.name}>
            <button aria-pressed={n === i} onClick={() => set(i)}>
              <small>0{i + 1}</small>
              {l.name}
              <ArrowUpRight />
            </button>
            <div>
              <p>{explanations[i]}</p>
              <span>{l.areas.join(" · ")}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
const nodes = [
  "Infrastructure",
  "Connectivity",
  "Data",
  "Intelligence",
  "Applications",
  "Security",
];
const nodeCaps = [
  [0, 7],
  [1, 6],
  [3, 5],
  [3, 9],
  [2, 5],
  [4, 1],
];
export function Network() {
  const [n, set] = useState(0);
  return (
    <div className="split">
      <div className="network">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {nodes.map((_, i) => (
            <path
              key={i}
              stroke={i === n ? "#397dff" : "#70839f"}
              strokeWidth={i === n ? 0.6 : 0.2}
              transform={"rotate(" + i * 60 + " 50 50)"}
              d="M50 12 83 69M50 12V88M50 12 83 31"
              fill="none"
            />
          ))}
        </svg>
        {nodes.map((name, i) => (
          <button
            key={name}
            style={{
              left: 50 + Math.sin((i * Math.PI) / 3) * 38 + "%",
              top: 50 - Math.cos((i * Math.PI) / 3) * 38 + "%",
            }}
            aria-pressed={n === i}
            onClick={() => set(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div>
        <h3>{nodes[n]}</h3>
        <p>{explanations[[0, 1, 2, 2, 3, 4][n]]}</p>
        <Rows items={nodeCaps[n].map((j) => caps[j])} />
      </div>
    </div>
  );
}
export function Matrix() {
  const [n, set] = useState(0);
  return (
    <div className="split">
      <div>
        <label className="mono" htmlFor="industry">
          Select an industry
        </label>
        <select id="industry" value={n} onChange={(e) => set(+e.target.value)}>
          {industries.map((s, i) => (
            <option key={i} value={i}>
              {s.name}
            </option>
          ))}
        </select>
        <p>{industries[n].scenario}</p>
      </div>
      <Rows items={industries[n].ids.map((i) => caps[i])} />
    </div>
  );
}
export function IndustryGrid() {
  return (
    <div className="sectors">
      {industries.map((x, i) => (
        <Link href={x.href} key={x.href}>
          <Photo id={x.image} />
          <small>{String(i + 1).padStart(2, "0")}</small>
          <strong>{x.name}</strong>
          <ArrowUpRight />
        </Link>
      ))}
    </div>
  );
}
