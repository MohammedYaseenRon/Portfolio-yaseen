import HeroSection from "@/components/HeroSection";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Agents from "@/components/Agents";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <Projects />
        <Services />
        <Agents />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
