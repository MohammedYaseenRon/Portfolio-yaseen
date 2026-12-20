"use client";

import BookCall from "./BookCall";
import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";

const email = "yaseenron070@gmail.com";

export default function Contact() {
  const [feedback, setFeedback] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("Email copied");
    } catch {
      setFeedback("Select the address to copy it");
    }
    setTimeout(() => setFeedback(""), 2600);
  }

  return (
    <section id="contact">
      <div className="wrap section">
        <svg width="54" height="40" viewBox="0 0 18 13" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M0 0h18v13H0zm2 1v1h2v2h2v1h2v2h2V5h2V4h2V2h2V1zm-1 2v9h16V3h-2v2h-2v1h-2v2H7V6H5V5H3V3z"/>
        </svg>
        <h2>Have a project <em>in mind?</em></h2>
        <p>Tell me what you want to build or which task you’d like to automate.</p>
        <BookCall email={email}/>
        <div className="email">
          <a href={"mailto:" + email + "?subject=Project%20inquiry"}>{email} <ArrowUpRight size={21}/></a>
          <button onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
            {feedback === "Email copied" ? <Check size={18}/> : <Copy size={18}/>}
          </button>
        </div>
        <span role="status">{feedback}</span>
      </div>
    </section>
  );
}
