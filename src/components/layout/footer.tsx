import Link from "next/link";
import { Logo, CTA } from "../ui/shared";
import { linkedin, legal, resources } from "@/content/company";
import { pages } from "@/content/routes";
export function Final() {
  return (
    <section className="blockSpace final">
      <div className="wrap">
        <h2>Let’s Build What Comes Next.</h2>
        <p>
          Connect with Inderdeep Global Technologies to explore technology
          solutions, infrastructure projects and strategic partnerships.
        </p>
        <CTA href="/contact">Start a Conversation</CTA>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footMain">
          <div>
            <Logo />
            <p>
              Engineering Intelligence.
              <br />
              Building Tomorrow.
            </p>
          </div>
          {[
            [1, 2, 3, 10],
            [4, 5, 6, 7],
            [8, 9, 11],
          ].map((group, i) => (
            <div key={i}>
              <strong>{["Company", "Expertise", "Connect"][i]}</strong>
              {group.map((j) => (
                <Link key={j} href={pages[j].href}>
                  {j === 6 ? "Government Solutions" : pages[j].name}
                </Link>
              ))}
              {i === 2 && linkedin && <a href={linkedin}>LinkedIn</a>}
              {i === 0 && !!resources.length && (
                <Link href="/company#resources">Resources</Link>
              )}
            </div>
          ))}
        </div>
        <div className="footBase">
          <span>
            © {new Date().getFullYear()} {legal}
          </span>
          {pages.slice(12).map((x) => (
            <Link key={x.href} href={x.href}>
              {x.name}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
