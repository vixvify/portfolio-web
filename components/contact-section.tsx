import Image from "next/image";
import { contacts } from "@/data/portfolio";
import { PixelMark } from "./pixel-mark";
import { PixelScene } from "./pixel-scene";

export function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <Image src="/bangkok-dusk.png" alt="" fill sizes="(max-width: 760px) 1100px, 100vw" className="contact-sky" />
      <PixelScene scene="skyline" />
      <div className="atlas-body">
        <a href="mailto:asnaweeezor@gmail.com" data-scroll-motion className="contact-invitation">
          <h2>Let&apos;s <em>talk.</em></h2>
          <span className="contact-icon" aria-hidden="true"><PixelMark name="mail" /></span>
        </a>
        <div className="contact-bottom">
          <p>Bangkok, Thailand</p>
          <div className="contact-links">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                className="contact-link"
              >
                {contact.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        <footer className="site-footer"><span>© {new Date().getFullYear()} Vixvify</span><a href="#top">Back to top ↑</a></footer>
      </div>
    </section>
  );
}
