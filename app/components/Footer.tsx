import Link from "next/link";
import { CAL_URL, FOOTER, INTRO, SITE, WRITING } from "../content";

export function Footer() {
  return (
    <footer id="contact" className="site-footer frame">
      <div className="footer-top">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2>Let’s talk.</h2>
          <a className="button-light" href={CAL_URL}>
            {INTRO.cta.label} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/work">Work</Link>
          <Link href="/about">About</Link>
          {WRITING.length > 0 && <Link href="/#writing">Writing</Link>}
        </nav>
        <div className="social-links">
          {FOOTER.socials.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
      <div className="footer-signature" aria-hidden="true">
        NOAH KIM
      </div>
      <div className="footer-base">
        <span>
          © {new Date().getFullYear()} {SITE.name}
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
