"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CalendarDays, X } from "lucide-react";

const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

function localMinute() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000 + 60000).toISOString().slice(0, 16);
}

export default function BookCall({ email }: { email: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zone, setZone] = useState("");
  const [min, setMin] = useState("");

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const date = new Date(String(data.get("time")));
    if (date.getTime() <= Date.now()) {
      setMin(localMinute());
      event.currentTarget.querySelector("input")?.setCustomValidity("Please choose a future time.");
      event.currentTarget.reportValidity();
      return;
    }
    const format = (timeZone: string) => date.toLocaleString("en-GB", {
      dateStyle: "full", timeStyle: "short", timeZone,
    });
    const body = [
      "Hi Yaseen,", "",
      "Could we schedule a free 15-minute call?",
      format(zone) + " (" + zone + ")",
      ...(zone === "Asia/Kolkata" || zone === "Asia/Calcutta" ? [] : [format("Asia/Kolkata") + " (India)"]),
      "", String(data.get("brief")).trim(), "", "Please confirm this time or suggest another."
    ].join("\n");
    window.location.href = "mailto:" + email + "?subject=15-minute%20project%20call&body=" + encodeURIComponent(body);
  }

  const label = <><CalendarDays size={19}/> Book a free 15-minute call</>;
  if (bookingUrl) {
    return <a className="bookCall" href={bookingUrl} target="_blank" rel="noopener">{label}</a>;
  }
  return (
    <>
      <button className="bookCall" onClick={() => {
        setZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
        setMin(localMinute());
        dialog.current?.showModal();
      }}>{label}</button>
      <dialog className="callDialog" ref={dialog} aria-labelledby="callTitle"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <form onSubmit={prepareEmail}>
          <button type="button" aria-label="Close call request" onClick={() => dialog.current?.close()}><X size={21}/></button>
          <h3 id="callTitle">Free 15-minute call</h3>
          <p>Pick a time to discuss your project. Send the request from your email app and I’ll confirm by email.</p>
          <label htmlFor="callTime">Preferred time</label>
          <input id="callTime" name="time" type="datetime-local" min={min} required
            onChange={event => event.currentTarget.setCustomValidity("")}/>
          <small>Your time zone · {zone}</small>
          <label htmlFor="brief">What would you like to discuss?</label>
          <textarea id="brief" name="brief" rows={3} maxLength={400} required placeholder="A new website, an app, or a task to automate…"/>
          <button className="bookCall" type="submit">Open email draft <ArrowUpRight size={18}/></button>
          <small>Or email <a href={"mailto:" + email}>{email}</a> directly.</small>
        </form>
      </dialog>
    </>
  );
}
