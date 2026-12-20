"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="wrap bar" onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <a className="brand" href="#home" aria-label="yaseen.works home" onClick={() => setOpen(false)}>
        <Image src="/mark.svg" alt="" width={32} height={36} unoptimized/><span>yaseen.<em>works</em></span>
      </a>
      <nav id="navigation" className={open ? "open" : ""}>
        {["Work", "Services", "AI agents", "Experience", "Contact"].map(item =>
          <a key={item} href={"#" + item.toLowerCase().replace(" ", "-")} onClick={() => setOpen(false)}>{item}</a>
        )}
      </nav>
      <a className="resume" href="/Yaseen_Ron.pdf" target="_blank" rel="noopener">Résumé <ArrowUpRight size={17}/></a>
      <button className="menu" aria-controls="navigation" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        {open ? <X/> : <Menu/>}
      </button>
    </header>
  );
}
