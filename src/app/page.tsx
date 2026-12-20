import HeroSection from "@/components/HeroSection";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
