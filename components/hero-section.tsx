import Image from "next/image";
import styles from "./intro.module.css";
import Link from "next/link";
import { contacts, profilePhoto } from "@/data/portfolio";

export function HeroSection() {
  const github = contacts.find((contact) => contact.label === "GitHub");
  return (
    <section id="top" className={styles["galaxy-hero"]}>
      <div className={styles["galaxy-copy"]}>
        <div className={styles["hero-identity"]}>
          <div>
            <h1 className={styles["transmission"]}>Vixvify</h1>
            <p className={styles["hero-role"]}>Full-stack developer</p>
            <p className={styles["galaxy-bio"]}>
              Applied Computer Science · KMUTT
              <br />
              Bangkok, Thailand
            </p>
          </div>
          <div className={styles["portrait-frame"]}>
            <div className={styles["profile-photo"]}>
              {profilePhoto ? (
                <Image
                  src={profilePhoto}
                  alt="Portrait of Vixvify"
                  fill
                  sizes="(max-width: 767px) clamp(64px, 23vw, 104px), clamp(128px, 15vw, 200px)"
                  unoptimized
                  preload
                />
              ) : (
                <span aria-hidden="true">V</span>
              )}
            </div>
          </div>
        </div>
        <div className={styles["hero-actions"]}>
          <a href="#projects" className={`button ${styles["primary-action"]}`}>
            Selected work <span aria-hidden="true">↓</span>
          </a>
          {github && (
            <a
              className={`button ${styles["github-profile"]}`}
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
