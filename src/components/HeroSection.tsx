import { ArrowDown, ArrowUpRight } from "lucide-react";
import Navbar from "./Navbar";

export default function HeroSection() {
  return (
    <section id="home">
      <Navbar/>
      <div className="wrap intro">
        <a href="#contact" className="availability"><i/> Available for freelance work</a>
        <h1>I build websites,<br/><em>apps &amp; AI agents.</em></h1>
        <p className="pitch">I build the tools your customers use and automate the repetitive work behind the scenes.</p>
        <div className="actions">
          <a className="button primary" href="#work">View my work <ArrowDown size={18}/></a>
          <a className="button" href="#contact">Get in touch <ArrowUpRight size={18}/></a>
        </div>
      </div>
    </section>
  );
}
