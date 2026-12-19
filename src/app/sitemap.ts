import { origin, url } from "@/config/site";
import { directory } from "@/content/routes";
export default function sitemap() {
  return directory.map((p) => ({
    url: origin ? url(p.href) : "http://localhost:3000" + p.href,
  }));
}
