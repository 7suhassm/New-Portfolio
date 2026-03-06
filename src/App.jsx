import ThreeBackground from "./components/ThreeBackground";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ExperienceSection from "./sections/ExperienceSection";
import ProjectsSection from "./sections/ProjectsSection";
import CertSection from "./sections/CertSection";
import ContactSection from "./sections/ContactSection";

export default function App() {
  return (
    <>
      <ThreeBackground />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
