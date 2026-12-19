import { origin, url } from "@/config/site";
export default function robots() {
  return {
    rules: origin
      ? { userAgent: "*", allow: "/", disallow: "/api/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: origin ? url("/sitemap.xml") : undefined,
  };
}
