import Image from "next/image";
import styles from "./intro.module.css";
import Link from "next/link";
import { contacts, profilePhoto } from "@/data/portfolio";
import { PixelMark } from "./pixel-mark";

export function HeroSection() {
  const github = contacts.find((contact) => contact.label === "GitHub");
  return (
    <section id="top" className={styles.hero}>
      <div data-scroll-motion="hero" className={styles["hero-copy"]}>
        <div className={styles["hero-name"]}>
          <h1 className={styles["hero-title"]}>Vixvify</h1>
          <p className={styles["hero-role"]}>Full-stack developer</p>
          <p className={styles["hero-bio"]}>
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
                sizes="(max-width: 767px) clamp(64px, 23vw, 104px), clamp(128px, 19vw, 240px)"
                unoptimized
                preload
              />
            ) : (
              <span aria-hidden="true">V</span>
            )}
          </div>
          <PixelMark name="cursor" />
        </div>
        <div className={styles["hero-actions"]}>
          <a href="#projects" className={styles["primary-action"]}>
            Selected work <span aria-hidden="true">↓</span>
          </a>
          {github && (
            <a
              className={styles["secondary-action"]}
              href={github.href}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          <Link href="/projects" className={styles["secondary-action"]}>
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
