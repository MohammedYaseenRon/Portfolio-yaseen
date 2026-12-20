"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Github, Pause, Play, X } from "lucide-react";

import useProjectRotation from "./useProjectRotation";
import "./projects.css";

const projects = [
  {
    title: "HireMe", theme: "ember", category: "Hiring platform", image: "/hireme.png",
    repo: "MohammedYaseenRon/Talent_Arena", live: "https://talent-arena-iota.vercel.app",
    description: "Recruiters create coding challenges, run submissions in a live preview and compare candidates with AI-assisted reviews.",
    challenge: "A code submission alone doesn’t tell a recruiter how the finished interface behaves. Reviewers need to see the candidate’s work in action.",
    approach: "I connected the recruiter dashboard to a timed challenge workspace. Each submission opens in a review screen with a running Sandpack preview and an AI-assisted evaluation.",
    outcome: "Recruiters can inspect the code, test the interface and compare submissions without setting up each project locally.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Gemini AI"],
  },
  {
    title: "Marketplace", theme: "dusk", category: "E-commerce", image: "/vendor.jpeg",
    repo: "MohammedYaseenRon/social-acc", live: "https://social-acc.vercel.app",
    description: "A multi-vendor store with dashboards for sellers and admins, a synced shopping cart and Razorpay checkout.",
    challenge: "Shoppers need one checkout even when products come from different sellers. Sellers need control over their own listings, while administrators need oversight of the marketplace.",
    approach: "I separated the storefront from the management dashboards. Shoppers can filter products and keep a synced cart, vendors can manage listings, and admins can approve new sellers.",
    outcome: "The storefront takes a shopper from product discovery through Razorpay checkout and order confirmation. The same catalog supports the vendor and admin views.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Recharts"],
  },
  {
    title: "CityFix", theme: "forest", category: "Mobile app", image: "/city.jpeg",
    repo: "Sumeet-2023/CityFix",
    description: "Residents map local issues, vote on priorities and organize community fundraisers. Our team placed third at the GNEC Global Hackathon.",
    challenge: "Neighborhood issues are easy to lose in a group chat. Residents need a way to see where a problem is, who else is affected and what they can do together.",
    approach: "Our team built a map-based reporting flow in React Native. Residents can flag issues, vote on priorities and organize events or fundraising around a shared goal.",
    outcome: "CityFix placed third among more than 60 teams at the GNEC Global Hackathon, competing in the sustainable cities and communities challenge.",
    stack: ["React Native", "Node.js", "Zustand"],
  },
  {
    title: "takeUforward", theme: "ocean", category: "Education", image: "/edu.jpeg",
    repo: "MohammedYaseenRon/tuf-landing", live: "https://tuf-landing-xi.vercel.app",
    description: "A responsive landing page redesign that helps learners explore courses, practice tools and subscription options.",
    challenge: "Learners comparing a paid plan with free resources need to understand what they get before choosing a subscription.",
    approach: "I built a responsive landing page with feature tabs, a plan comparison, pricing and expandable answers to common questions. Each section addresses a different decision a learner faces.",
    outcome: "The redesign lets visitors explore the learning tools, compare plans and review pricing on the same page, on desktop or mobile.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
  },
];


export default function Projects() {
  const [filter, setFilter] = useState("All");
  const study = useRef<HTMLDialogElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const visible = projects.filter(project => filter === "All" ||
    (filter === "Mobile" ? project.category === "Mobile app" : project.category !== "Mobile app"));
  const section = useRef<HTMLElement>(null);
  const rotation = useProjectRotation(visible.length, section);
  const { index, setIndex, move, paused, setPaused } = rotation;
  const current = visible[index];

  return (
    <section id="work" className="wrap section" ref={section}
      aria-label="Selected work" aria-roledescription="carousel"
      onPointerEnter={e => { if (e.pointerType === "mouse") rotation.setHovering(true); }}
      onPointerLeave={e => { if (e.pointerType === "mouse") rotation.setHovering(false); }}
      onPointerDown={() => rotation.setKeyboard(false)}
      onTouchStart={() => rotation.setTouching(true)}
      onTouchEnd={e => rotation.setTouching(e.touches.length > 0)}
      onTouchCancel={() => rotation.setTouching(false)}
      onFocus={e => rotation.setKeyboard(e.target.matches(":focus-visible"))}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) rotation.setKeyboard(false); }}
    >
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
          onTouchStart={rotation.beginSwipe}
          onTouchEnd={rotation.finishSwipe}
          onClick={event => {
            if (event.detail && rotation.consumeSwipe()) return;
            rotation.setPreview(true);
            modal.current?.showModal();
          }}>
          <span className="device" key={current.image}>
            <Image src={current.image} alt="" width={1200} height={555} sizes="(max-width: 850px) 88vw, 650px"/>
          </span>
          <Expand size={18}/>
        </button>
        <div className="details">
          <div className="slides" aria-live={rotation.running ? "off" : "polite"}>
            {visible.map(project => (
              <article key={project.title} aria-hidden={project !== current}>
                <span className="category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
                <div className="projectLinks">
                  <button className="readStudy" onClick={() => {
                    rotation.setPreview(true);
                    study.current?.showModal();
                    study.current?.scrollTo(0, 0);
                  }}>Case study <ArrowRight size={17}/></button>
                  {project.live && <a href={project.live} target="_blank" rel="noopener">Live demo <ArrowUpRight size={18}/></a>}
                  {!project.live && <a href={"https://github.com/" + project.repo} target="_blank" rel="noopener"><Github size={17}/> Source code</a>}
                </div>
              </article>
            ))}
          </div>
          {visible.length > 1 && <div className="paging">
            <button aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft size={20}/></button>
            <button aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              title={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused(value => !value)}>
              {paused ? <Play size={17}/> : <Pause size={17}/>}
            </button>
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
      <dialog className="study" ref={study} aria-labelledby="study-title"
        onClose={() => rotation.setPreview(false)}
        onClick={event => { if (event.target === study.current) study.current.close(); }}>
        <div className="studyBar">
          <span>Case study / {current.category}</span>
          <button onClick={() => study.current?.close()} aria-label="Close case study"><X size={22}/></button>
        </div>
        <div className="studyBody">
          <h3 id="study-title">{current.title}</h3>
          <div className="studyImage" data-theme={current.theme}>
            <Image src={current.image} width={1100} height={510} sizes="(max-width: 760px) 86vw, 620px" alt={current.title + " interface"}/>
          </div>
          <h4>The challenge</h4>
          <p>{current.challenge}</p>
          <h4>{current.theme === "forest" ? "Our approach" : "My approach"}</h4>
          <p>{current.approach}</p>
          <h4>The result</h4>
          <p>{current.outcome}</p>
          <div className="projectLinks">
            {current.live && <a href={current.live} target="_blank" rel="noopener">Live demo <ArrowUpRight size={17}/></a>}
            <a href={"https://github.com/" + current.repo} target="_blank" rel="noopener"><Github size={17}/> Source code</a>
          </div>
        </div>
      </dialog>
      <dialog ref={modal} onClose={() => rotation.setPreview(false)} aria-label={current.title + " preview"} onClick={e => {
        if (e.target === modal.current) modal.current.close();
      }}>
        <button onClick={() => modal.current?.close()} aria-label="Close preview"><X/></button>
        <Image key={current.image} unoptimized src={current.image} alt={current.title + " screenshot"} width={1600} height={900}/>
      </dialog>
    </section>
  );
}
