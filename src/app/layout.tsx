import localFont from "next/font/local";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import Header from "@/components/navigation/header";
import { Footer } from "@/components/layout/footer";
import { directory } from "@/content/routes";
import { origin } from "@/config/site";
const display = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--display-face",
  weight: "200 800",
  display: "swap",
});
const body = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--body-face",
  weight: "100 900",
  display: "swap",
});
export const metadata = {
  metadataBase: new URL(origin ?? "http://localhost:3000"),
  robots: origin ? undefined : { index: false, follow: false },
};
const index = directory.map((p) => ({
  name: p.name,
  href: p.href,
  description: [
    p.description,
    ...("scope" in p && Array.isArray(p.scope) ? p.scope : []),
    ...("blocks" in p && Array.isArray(p.blocks) ? p.blocks : []),
  ].join(" "),
}));
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + body.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header index={index} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
