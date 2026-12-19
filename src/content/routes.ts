import { articles } from "./insights";
import { caps } from "./capabilities";
import { industries } from "./industries";
export const pages = [
  [
    "/",
    "Home",
    "Intelligent digital infrastructure, engineering and IT system integration for government and enterprise projects in India.",
  ],
  [
    "/company",
    "About Us",
    "Get to know Inderdeep Global Technologies, our approach to engineering and our direction as a new Indian technology venture.",
  ],
  [
    "/company/leadership",
    "Leadership",
    "Leadership priorities, governance and accountability at IGT.",
  ],
  [
    "/company/vision",
    "Vision & Mission",
    "The principles behind our approach to intelligent infrastructure.",
  ],
  [
    "/capabilities",
    "Capabilities",
    "Explore digital infrastructure solutions, government ICT, data intelligence, enterprise systems and engineering services.",
  ],
  [
    "/industries",
    "Industries",
    "Explore technology requirements across twelve public and private sectors.",
  ],
  [
    "/government",
    "Government",
    "Government IT infrastructure, ICT modernisation and digital public services in India. Discuss a tender or turnkey project.",
  ],
  [
    "/technology",
    "Technology & Innovation",
    "Explore the links between infrastructure, intelligence and applications, alongside future research interests.",
  ],
  [
    "/partnerships",
    "Partnerships",
    "Discuss OEM authorisation, distribution, implementation partnerships and research opportunities with IGT.",
  ],
  [
    "/insights",
    "Insights",
    "Engineering perspectives on digital infrastructure, public services, cybersecurity and artificial intelligence.",
  ],
  [
    "/careers",
    "Careers",
    "Register interest in engineering, project delivery and technology roles.",
  ],
  [
    "/contact",
    "Contact",
    "Connect with IGT about a technology project, procurement requirement or corporate enquiry.",
  ],
  [
    "/privacy-policy",
    "Privacy Policy",
    "How IGT handles enquiry information and application documents.",
  ],
  [
    "/terms",
    "Terms of Use",
    "Conditions for using this website, its illustrations and publications.",
  ],
  [
    "/sitemap",
    "Sitemap",
    "Browse all company, capability, industry, technology and insight pages.",
  ],
].map(([href, name, description]) => ({ href, name, description }));
export const directory = [...pages, ...caps, ...industries, ...articles];
export function find(path: string) {
  return directory.find((p) => p.href === path)!;
}
