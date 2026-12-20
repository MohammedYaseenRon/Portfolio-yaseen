import HeroSection from "@/components/HeroSection";
import Projects from "@/components/Projects";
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
        <Agents />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
