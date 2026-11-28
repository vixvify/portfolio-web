import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { LoadingScreen } from "@/components/loading-screen";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import { StackSection } from "@/components/stack-section";

export default function Home() {
  return (
    <main className="site-shell min-h-screen">
      <LoadingScreen />
      <SiteHeader />
      <div className="page-content">
        <HeroSection />
        <div className="atlas-body">
          <ProjectsSection />
          <div className="profile-spread">
            <StackSection />
            <ExperienceSection />
          </div>
          <ContactSection />
        </div>
      </div>
    </main>
  );
}
