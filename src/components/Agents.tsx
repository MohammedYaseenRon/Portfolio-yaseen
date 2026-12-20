"use client";

import { useState } from "react";
import { ArrowUpRight, Inbox, NotebookPen, Table2 } from "lucide-react";

const examples = [
  {
    label: "Inbox",
    icon: Inbox,
    task: "Handle order inquiries",
    input: "A customer emails to ask when their order will arrive.",
    action: "The agent finds the order, checks tracking and drafts a reply.",
    output: "You review the delivery estimate and send the reply.",
  },
  {
    label: "Meetings",
    icon: NotebookPen,
    task: "Turn calls into tasks",
    input: "A client call ends with several decisions and deadlines.",
    action: "The agent reads the transcript and lists each task, owner and due date.",
    output: "You confirm the list before it goes into your project board.",
  },
  {
    label: "Reports",
    icon: Table2,
    task: "Prepare a daily sales update",
    input: "Your team records orders and refunds in a spreadsheet.",
    action: "The agent compares daily totals and flags unusual changes.",
    output: "You get a morning summary with links to the rows worth checking.",
  },
];

export default function Agents() {
  const [selected, setSelected] = useState(0);
  const flow = examples[selected];

  return (
    <section id="ai-agents" className="wrap section agents">
      <div className="agentIntro">
        <h2>Custom <em>AI agents</em></h2>
        <p>I connect AI agents to the tools you already use. They handle recurring tasks so you can spend more time with clients and less time moving information between apps.</p>
        <a href={"mailto:yaseenron070@gmail.com?subject=" + encodeURIComponent("AI automation inquiry — " + flow.label)}>
          Discuss your workflow <ArrowUpRight size={18}/>
        </a>
      </div>
      <div className="demo">
        <div className="choices" role="group" aria-label="Example workflows">
          {examples.map(({label, icon: Icon}, index) => (
            <button key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <Icon size={17}/>{label}
            </button>
          ))}
        </div>
        <div className="workflow" aria-live="polite" aria-atomic="true">
          <span>Example workflow</span>
          <h3>{flow.task}</h3>
          <ol>
            <li><b>Trigger</b>{flow.input}</li>
            <li><b>AI agent</b>{flow.action}</li>
            <li><b>Result</b>{flow.output}</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
