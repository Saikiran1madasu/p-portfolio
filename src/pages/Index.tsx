import Navbar from "@/components/Navbar";
import NeuralBackground from "@/components/NeuralBackground";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ParallaxDivider from "@/components/ParallaxDivider";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import ExperienceSection from "@/components/ExperienceSection";
import BlogSection from "@/components/BlogSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <NeuralBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ParallaxDivider />
        <ProjectsSection />
        <TechStackSection />
        <ExperienceSection />
        <BlogSection />
        <FooterSection />
      </main>
    </div>
  );
};

export default Index;
