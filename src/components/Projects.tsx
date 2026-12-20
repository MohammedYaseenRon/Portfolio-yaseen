"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Github, X } from "lucide-react";

import "./projects.css";

const projects = [
  {
    title: "HireMe", theme: "ember", category: "Hiring platform", image: "/hireme.png",
    repo: "MohammedYaseenRon/Talent_Arena", live: "https://talent-arena-iota.vercel.app",
    description: "Recruiters create coding challenges, run submissions in a live preview and compare candidates with AI-assisted reviews.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Gemini AI"],
  },
  {
    title: "Marketplace", theme: "dusk", category: "E-commerce", image: "/vendor.jpeg",
    repo: "MohammedYaseenRon/social-acc", live: "https://social-acc.vercel.app",
    description: "A multi-vendor store with dashboards for sellers and admins, a synced shopping cart and Razorpay checkout.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Recharts"],
  },
  {
    title: "CityFix", theme: "forest", category: "Mobile app", image: "/city.jpeg",
    repo: "Sumeet-2023/CityFix",
    description: "Residents map local issues, vote on priorities and organize community fundraisers. Our team placed third at the GNEC Global Hackathon.",
    stack: ["React Native", "Node.js", "Zustand"],
  },
  {
    title: "takeUforward", theme: "ocean", category: "Education", image: "/edu.jpeg",
    repo: "MohammedYaseenRon/tuf-landing", live: "https://tuf-landing-xi.vercel.app",
    description: "A responsive landing page redesign that helps learners explore courses, practice tools and subscription options.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
  },
];


export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const visible = projects.filter(project => filter === "All" ||
    (filter === "Mobile" ? project.category === "Mobile app" : project.category !== "Mobile app"));
  const current = visible[index];

  function move(direction: number) {
    setIndex(value => (value + direction + visible.length) % visible.length);
  }

  return (
    <section id="work" className="wrap section">
      <div className="sectionHead">
        <h2>Selected <em>work</em></h2>
        <div className="filters" role="group" aria-label="Filter work">
          {["All", "Web", "Mobile"].map(label =>
            <button key={label} aria-pressed={filter === label} onClick={() => {
              if (filter !== label) { setFilter(label); setIndex(0); }
            }}>{label}</button>
          )}
        </div>
      </div>
      <div className="showcase">
        <button className="scene" data-theme={current.theme} aria-label={"Enlarge " + current.title + " screenshot"}
          onClick={() => modal.current?.showModal()}>
          <span className="device" key={current.image}>
            <Image src={current.image} alt="" width={1200} height={555} sizes="(max-width: 850px) 88vw, 650px"/>
          </span>
          <Expand size={18}/>
        </button>
        <div className="details">
          <article key={current.title} aria-live="polite">
            <span className="category">{current.category}</span>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            <ul>{current.stack.map(item => <li key={item}>{item}</li>)}</ul>
            <div className="projectLinks">
              {current.live && <a href={current.live} target="_blank" rel="noopener">Live demo <ArrowUpRight size={18}/></a>}
              <a href={"https://github.com/" + current.repo} target="_blank" rel="noopener"><Github size={17}/> Source code</a>
            </div>
          </article>
          {visible.length > 1 && <div className="paging">
            <button aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft size={20}/></button>
            <button aria-label="Next project" onClick={() => move(1)}><ArrowRight size={20}/></button>
            <span>{index + 1} / {visible.length}</span>
          </div>}
        </div>
      </div>
      {visible.length > 1 && <div className="reel" role="group" aria-label="Select a project">
        {visible.map((project, i) => (
          <button key={project.title} data-theme={project.theme} aria-pressed={index === i} onClick={() => setIndex(i)}>
            <span><Image src={project.image} alt="" width={100} height={58}/></span>
            {project.title}
          </button>
        ))}
      </div>}
      <dialog ref={modal} aria-label={current.title + " preview"} onClick={e => {
        if (e.target === modal.current) modal.current.close();
      }}>
        <button onClick={() => modal.current?.close()} aria-label="Close preview"><X/></button>
        <Image key={current.image} unoptimized src={current.image} alt={current.title + " screenshot"} width={1600} height={900}/>
      </dialog>
    </section>
  );
}
