"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, Expand, Github, X } from "lucide-react";

const projects = [
  {
    title: "HireMe", category: "Hiring platform", image: "/hireme.png",
    repo: "MohammedYaseenRon/Talent_Arena", live: "https://talent-arena-iota.vercel.app",
    description: "Recruiters create coding challenges, run submissions in a live preview and compare candidates with AI-assisted reviews.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Gemini AI"],
  },
  {
    title: "Marketplace", category: "E-commerce", image: "/vendor.jpeg",
    repo: "MohammedYaseenRon/social-acc", live: "https://social-acc.vercel.app",
    description: "A multi-vendor store with dashboards for sellers and admins, a synced shopping cart and Razorpay checkout.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Recharts"],
  },
  {
    title: "CityFix", category: "Mobile app", image: "/city.jpeg",
    repo: "Sumeet-2023/CityFix",
    description: "Residents map local issues, vote on priorities and organize community fundraisers. Our team placed third at the GNEC Global Hackathon.",
    stack: ["React Native", "Node.js", "Zustand"],
  },
  {
    title: "takeUforward", category: "Education", image: "/edu.jpeg",
    repo: "MohammedYaseenRon/tuf-landing", live: "https://tuf-landing-xi.vercel.app",
    description: "A responsive landing page redesign that helps learners explore courses, practice tools and subscription options.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(project => filter === "All" ||
    (filter === "Mobile" ? project.category === "Mobile app" : project.category !== "Mobile app"));
  const modal = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(projects[0]);
  return (
    <section id="work" className="wrap section">
      <div className="sectionHead">
        <h2>Selected <em>work</em></h2>
        <div className="filters" role="group" aria-label="Filter work">
          {["All", "Web", "Mobile"].map(label =>
            <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
          )}
        </div>
      </div>
      <div className="projects">
        {visible.map(project => (
          <article key={project.title} data-mobile={project.category === "Mobile app"}>
            <button className="preview" aria-label={"Enlarge " + project.title + " screenshot"} onClick={() => {
              setCurrent(project);
              modal.current?.showModal();
            }}>
              <Image src={project.image} alt="" width={960} height={445} sizes="(max-width: 760px) 92vw, 550px"/>
              <Expand size={17}/>
            </button>
            <div className="projectTitle"><h3>{project.title}</h3><span>{project.category}</span></div>
            <p>{project.description}</p>
            <ul>{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
            <div className="links">
              {project.live && <a href={project.live} target="_blank" rel="noopener">Live demo <ArrowUpRight size={17}/></a>}
              <a href={"https://github.com/" + project.repo} target="_blank" rel="noopener"><Github size={16}/> Source code</a>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={modal} aria-label={current.title + " preview"} onClick={e => {
        if (e.target === modal.current) modal.current.close();
      }}>
        <button onClick={() => modal.current?.close()} aria-label="Close preview"><X/></button>
        <Image key={current.image} unoptimized src={current.image} alt={current.title + " screenshot"} width={1600} height={900}/>
      </dialog>
    </section>
  );
}
