import Image from "next/image";
import { profilePhoto } from "@/data/portfolio";
import styles from "@/components/intro.module.css";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { LivePreviewSection } from "@/components/live-preview-section";
import { PixelMark } from "@/components/pixel-mark";
import { PixelScene } from "@/components/pixel-scene";
import { PageMotion } from "@/components/page-motion";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import { StackSection } from "@/components/stack-section";

export default function Home() {
  return (
    <main className="site-shell dark-band min-h-screen">
      <SiteHeader />
      <div className="page-content">
        <HeroSection />
        <section id="about" aria-labelledby="about-heading" className={styles.about}>
          <div className={`atlas-body ${styles.intro}`}>
            {profilePhoto && (
              <div className={styles.portrait} data-scroll-motion>
                <Image
                  src={profilePhoto}
                  alt="Portrait of Vixvify"
                  width={634}
                  height={951}
                  unoptimized
                />
                <PixelMark name="cursor" />
              </div>
            )}
            <div className={styles.story}>
              <h2 id="about-heading" className="pixel-heading">
                <PixelMark name="pencil" />About me
              </h2>
              <p className={styles["about-lead"]}>
                A passionate <em>Full-stack Developer</em> with hands-on
                experience in professional software development.
              </p>
              <p className={styles["about-detail"]}>
                Interested in software engineering, system architecture, AI, and
                cloud computing, with a commitment to building scalable and
                reliable software solutions.
              </p>
              <nav className={styles.documents} aria-label="CV and resume">
                {["CV", "Resume"].map((label) => {
                  const href = `/documents/${label.toLowerCase()}.pdf`;
                  return (
                    <div key={label} className={styles.document}>
                      <span className={styles.fileType} aria-hidden="true">PDF</span>
                      <strong>{label}</strong>
                      <a href={href} target="_blank" rel="noreferrer" aria-label={`View ${label} (PDF, new tab)`}>
                        View <span aria-hidden="true">↗︎</span>
                      </a>
                      <a href={`${href}?download`} download aria-label={`Download ${label} (PDF)`}>
                        Download <span aria-hidden="true">↓</span>
                      </a>
                    </div>
                  );
                })}
              </nav>
            </div>
          </div>
        </section>
        <div className="work-band">
          <PixelScene scene="sunset" />
          <div className="atlas-body">
            <ProjectsSection />
          </div>
        </div>
        <LivePreviewSection />
        <div className="profile-band">
          <StackSection />
          <ExperienceSection />
        </div>
        <ContactSection />
      </div>
      <PageMotion />
    </main>
  );
}
