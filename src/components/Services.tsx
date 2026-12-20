"use client";

import { useEffect, useRef, useState } from "react";
import { AppWindow, Bot, Pause, Play, Store } from "lucide-react";
import { StoreDemo, AppDemo, AgentDemo } from "./ServiceDemos";
import "./services.css";

const services = [
  {
    title: "Websites & stores", short: "Websites", icon: Store, demo: StoreDemo,
    description: "I build responsive sites and online stores that guide customers from a product page to checkout.",
    example: "A shopper adds studio headphones to their cart.",
  },
  {
    title: "Custom apps", short: "Apps", icon: AppWindow, demo: AppDemo,
    description: "I build web and mobile apps for bookings, customer portals and the tools your team uses every day.",
    example: "A customer selects a time and books a design consultation.",
  },
  {
    title: "AI automation", short: "AI agents", icon: Bot, demo: AgentDemo,
    description: "I connect AI agents to your existing tools to prepare reports, organize records and draft replies for review.",
    example: "An agent reads an invoice and prepares a matching expense entry for review.",
  },
];

export default function Services() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const service = services[index];

  useEffect(() => {
    const preview = stage.current;
    if (!preview) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.4 && !document.hidden);
      setReduced(motion.matches);
    }, { threshold: 0.4 });
    const syncMotion = () => setReduced(motion.matches);
    const syncVisibility = () => {
      observer.disconnect();
      if (document.hidden) setVisible(false);
      else observer.observe(preview);
    };
    observer.observe(preview);
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  return (
    <section id="services" aria-labelledby="services-title">
      <div className="wrap section serviceLayout">
        <div className="serviceHead">
          <h2 id="services-title">What I <em>offer</em></h2>
          {!reduced && (
            <button className="serviceToggle" aria-label={paused ? "Play service demos" : "Pause service demos"}
              onClick={() => { setStill(false); setPaused(value => !value); }}>
              {paused ? <Play size={17}/> : <Pause size={17}/>}
            </button>
          )}
        </div>
        <div className="serviceChoices" role="group" aria-label="Select a service">
          {services.map(({ title, short, icon: Icon }, i) => (
            <button key={title} aria-pressed={index === i} aria-label={title}
              aria-controls="service-example" onClick={() => { setStill(paused); setIndex(i); }}>
              <Icon size={22} strokeWidth={1.6}/>
              <span>{title}</span><span>{short}</span>
            </button>
          ))}
        </div>
        <div className="serviceCopy">
          {services.map(({title, description}, i) =>
            <p key={title} aria-hidden={index !== i}>{description}</p>
          )}
        </div>
        <div ref={stage} id="service-example" className="serviceStage" data-still={still} data-running={visible && !paused && !reduced}
          role="img" aria-label={service.example}>
          <div className="serviceArt" key={service.title}>
            <service.demo/>
            <div className="serviceTime" onAnimationEnd={() => setIndex(i => (i + 1) % services.length)}/>
          </div>
        </div>
      </div>
    </section>
  );
}
