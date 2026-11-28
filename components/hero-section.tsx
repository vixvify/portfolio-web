import Link from "next/link";
import { contacts } from "@/data/portfolio";
import { HeroSculpture } from "./hero-sculpture";

export function HeroSection() {
  const github = contacts.find((contact) => contact.label === "GitHub");
  return (
    <section id="top" className="galaxy-hero">
      <HeroSculpture />
      <div className="galaxy-copy">
        <p className="signal-label">Full stack developer</p>
        <h1 className="transmission">Vixvify<span aria-hidden="true">Vixvify</span></h1>
        <p className="galaxy-bio">Applied Computer Science · KMUTT<br />Bangkok, Thailand</p>
        <div className="hero-actions">
          <a href="#projects" className="button button-primary">Selected work <span aria-hidden="true">↓</span></a>
          {github && (
            <a className="button github-profile" href={github.href} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          <Link href="/projects" className="hero-text-link">All projects <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
