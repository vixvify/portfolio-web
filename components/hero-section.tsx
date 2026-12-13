import Image from "next/image";
import { contacts } from "@/data/portfolio";
import { PixelMark } from "./pixel-mark";
import { StudioCat } from "./studio-cat";
import styles from "./intro.module.css";

export function HeroSection() {
  const github = contacts.find((contact) => contact.label === "GitHub");
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.studio}>
        <Image src="/sunset-studio.png" alt="" fill sizes="(max-width: 760px) 185vw, 100vw" preload />
        <div className={styles.embers} />
        <div className={styles.terminal} />
        <StudioCat />
      </div>
      <div className="atlas-body">
        <div className={styles.copy}>
          <div className={styles.lives} aria-hidden="true">
            <PixelMark name="heart" />
            <PixelMark name="heart" />
            <PixelMark name="heart" />
          </div>
          <h1 className={styles.name}>
            <span className="sr-only">Vixvify</span>
            <svg aria-hidden="true" viewBox="0 0 70 16" fill="currentColor" shapeRendering="crispEdges">
              <path d="M0 0h4v7h1v2h2V7h1V0h4v7h-1v2h-1v2H9v2H3v-2H2V9H1V7H0z" />
              <path d="M14 0h4v3h-4zm0 4h4v9h-4z" />
              <path d="M20 4h4v2h2V4h4v2h-1v1h-2v3h2v1h1v2h-4v-2h-2v2h-4v-2h1v-1h2V7h-2V6h-1z" />
              <path d="M32 4h4v5h2V4h4v5h-1v2h-1v1h-1v1h-4v-1h-1v-1h-1V9h-1z" />
              <path d="M44 0h4v3h-4zm0 4h4v9h-4z" />
              <path d="M52 1h1V0h6v3h-3v1h3v3h-3v6h-4V7h-2V4h2z" />
              <path d="M60 4h4v5h2V4h4v10h-1v1h-1v1h-8v-3h6v-1h-5v-1h-1z" />
            </svg>
          </h1>
          <p className={styles.role}>Full-stack developer</p>
          <p className={styles.bio}>Applied Computer Science · KMUTT<br />Bangkok, Thailand</p>
          <div className={styles.actions}>
            <a href="#projects" className="collection-link">
              Selected work <span aria-hidden="true">↓</span>
            </a>
            {github && (
              <a className={styles.github} href={github.href} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗︎</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
