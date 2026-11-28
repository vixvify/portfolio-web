import Image from "next/image";
import Link from "next/link";
import { contacts, profilePhoto } from "@/data/portfolio";
import { HeroSculpture } from "./hero-sculpture";

export function HeroSection() {
  const github = contacts.find((contact) => contact.label === "GitHub");
  return (
    <section id="top" className="galaxy-hero">
      <HeroSculpture />
      <div className="galaxy-copy">
        <p className="signal-label">Full stack developer</p>
        <div className="hero-identity">
          <h1 className="transmission">
            Vixvify<span aria-hidden="true">Vixvify</span>
          </h1>
          <div className="profile-photo">
            {profilePhoto ? (
              <Image
                src={profilePhoto}
                alt="Portrait of Vixvify"
                fill
                sizes="(max-width: 767px) 88px, 206px"
                quality={100}
                unoptimized
                priority
              />
            ) : (
              <span aria-hidden="true">V</span>
            )}
          </div>
        </div>
        <p className="galaxy-bio">
          Applied Computer Science · KMUTT
          <br />
          Bangkok, Thailand
        </p>
        <div className="hero-actions">
          <a href="#projects" className="button button-primary">
            Selected work <span aria-hidden="true">↓</span>
          </a>
          {github && (
            <a
              className="button github-profile"
              href={github.href}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          <Link href="/projects" className="hero-text-link">
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
