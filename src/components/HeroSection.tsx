import { ArrowDown, ArrowUpRight } from "lucide-react";
import Navbar from "./Navbar";

export default function HeroSection() {
  return (
    <section id="home">
      <Navbar/>
      <div className="wrap intro">
        <a href="#contact" className="availability"><i/> Available for freelance work</a>
        <h1>I build websites<br/><em>and web apps.</em></h1>
        <p className="pitch">I’m a full-stack developer based in India. I help businesses bring online stores and custom software from idea to launch.</p>
        <div className="actions">
          <a className="button primary" href="#work">View my work <ArrowDown size={18}/></a>
          <a className="button" href="#contact">Get in touch <ArrowUpRight size={18}/></a>
        </div>
      </div>
    </section>
  );
}
