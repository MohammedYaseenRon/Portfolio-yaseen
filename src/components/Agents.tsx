"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight, Check, Inbox, ListChecks, Mail, NotebookPen, Pause,
  Play, Reply, RotateCcw, Table2, TrendingUp,
} from "lucide-react";
import "./agents.css";

const examples = [
  {
    label: "Inbox", icon: Inbox, title: "Order tracking",
    source: "Customer email", from: Mail, result: "Draft for review", to: Reply,
    actions: ["Read order #1842", "Check delivery status", "Draft a reply"],
    input: <><b>Maya Patel</b><p>Hi, when will my order #1842 arrive?</p></>,
    output: <><b>Reply to Maya</b><p>Hi Maya, your order has shipped. It’s due Friday, 12 June.</p></>,
  },
  {
    label: "Meetings", icon: NotebookPen, title: "Meeting follow-up",
    source: "Call transcript", from: NotebookPen, result: "Proposed tasks", to: ListChecks,
    actions: ["Find commitments", "Match owners and dates", "Create a task list"],
    input: <><p><b>Sam</b> I’ll send the proposal by Friday.</p><p><b>Jo</b> I’ll book a demo for Monday.</p></>,
    output: <><p className="task">Send proposal<small>Sam · Friday</small></p><p className="task">Book demo<small>Jo · Monday</small></p></>,
  },
  {
    label: "Reports", icon: Table2, title: "Daily sales report",
    source: "Sales sheet", from: Table2, result: "Morning summary", to: TrendingUp,
    actions: ["Read sales totals", "Compare both days", "Summarize the change"],
    input: <table><thead><tr><th>Day</th><th>Sales</th></tr></thead>
      <tbody><tr><td>Monday</td><td>₹40,000</td></tr><tr><td>Tuesday</td><td>₹50,000</td></tr></tbody></table>,
    output: <><b className="gain">+25%</b><div className="bars"><i/><i/></div><p>Tuesday sales rose by ₹10,000.</p></>,
  },
];

const end = 6;

export default function Agents() {
  const [selected, setSelected] = useState(0);
  const flow = examples[selected];
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const finished = step === end;
  const playing = visible && !paused;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    if (stage.current) observer.observe(stage.current);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const respectMotion = () => { if (motion.matches) { setPaused(true); setStep(end); } };
    const initial = requestAnimationFrame(respectMotion);
    motion.addEventListener("change", respectMotion);
    return () => {
      cancelAnimationFrame(initial);
      observer.disconnect();
      motion.removeEventListener("change", respectMotion);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (finished) {
        setSelected(value => (value + 1) % examples.length);
        setStep(0);
      } else {
        setStep(step + 1);
      }
    }, finished ? 5000 : 1450);
    return () => clearTimeout(timer);
  }, [playing, step, selected, finished]);

  function choose(index: number) {
    setSelected(index);
    setStep(paused ? end : 0);
  }

  function toggle() {
    if (paused && finished) setStep(0);
    setPaused(!paused);
  }

  return (
    <section id="ai-agents" className="wrap section agents">
      <div className="agentHead">
        <div>
          <h2>Custom <em>AI agents</em></h2>
          <p>See how an agent turns everyday requests into replies, tasks and reports you can review.</p>
        </div>
        <div className="choices" role="group" aria-label="Example workflows">
          {examples.map(({label, icon: Icon}, index) => (
            <button key={label} aria-pressed={selected === index} onClick={() => choose(index)}>
              <Icon size={17}/>{label}
            </button>
          ))}
        </div>
      </div>
      <div ref={stage} className="walkthrough" data-playing={playing}>
        <div className="player">
          <span>Example · {flow.title}</span>
          <div className="controls">
            <button aria-label="Replay current example" title="Replay current example" onClick={() => {
              setPaused(false);
              setStep(0);
            }}><RotateCcw/></button>
            <button onClick={toggle}>
              {paused ? <Play/> : <Pause/>}
              {paused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
        <div className="flow" key={flow.label}>
          <div className="node source">
            <div className="nodeTitle"><flow.from/>{flow.source}</div>
            <div className="sample">{flow.input}</div>
          </div>
          <div className="wire" data-moving={step === 1} data-done={step > 1} aria-hidden="true"/>
          <div className="node processor" data-active={step >= 2 && step < 5}>
            <div className="nodeTitle">
              <svg className="bot" viewBox="0 0 30 24" aria-hidden="true">
                <path fill="currentColor" d="M13 0h4v4h-1v2h9v3h3v12h-3v3H5v-3H2V9h3V6h9V4h-1z"/>
                <path fill="#111" d="M6 10h18v10H6z"/>
                <path fill="currentColor" className="eyes" d="M10 13h3v4h-3zm7 0h3v4h-3z"/>
              </svg>
              AI agent
            </div>
            <ol>
              {flow.actions.map((action, index) => (
                <li key={action} data-state={step > index+2 ? "done" : step === index+2 ? "busy" : "waiting"}>
                  <i>{step > index+2 && <Check size={12}/>}</i>{action}
                </li>
              ))}
            </ol>
          </div>
          <div className="wire" data-moving={step === 5} data-done={finished} aria-hidden="true"/>
          <div className="node output" data-ready={finished}>
            <div className="nodeTitle"><flow.to/>{flow.result}</div>
            <div className="sample" aria-live="off">
              {finished ? <div className="reveal">{flow.output}</div> :
                <div className="placeholder" aria-hidden="true"><i/><i/><i/></div>}
            </div>
          </div>
        </div>
        <div className="progress" aria-hidden="true"><i style={{width: (step / end * 100) + "%"}}/></div>
      </div>
      <a className="discuss" href={"mailto:yaseenron070@gmail.com?subject=" + encodeURIComponent("AI automation inquiry — " + flow.label)}>
        Discuss your workflow <ArrowUpRight size={18}/>
      </a>
    </section>
  );
}
