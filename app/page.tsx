import Image from "next/image";
import { profilePhoto } from "@/data/portfolio";
import styles from "@/components/intro.module.css";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { LivePreviewSection } from "@/components/live-preview-section";
import { PixelMark } from "@/components/pixel-mark";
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
            </div>
          </div>
        </section>
        <div className="work-band">
          <div className="atlas-body">
            <ProjectsSection />
          </div>
        </div>
        <LivePreviewSection />
        <div className="profile-band">
          <div className="atlas-body">
            <div className="profile-spread">
              <StackSection />
              <ExperienceSection />
            </div>
          </div>
        </div>
        <ContactSection />
      </div>
      <PageMotion />
    </main>
  );
}
