"use client";
import { useState } from "react";

// Topic chips on the guides library (Dec 16, 2026). The cards are rendered on the server;
// this only sets which topic is showing, and CSS rules written by the page hide the rest.
export default function GuideFilter({ cats, children }) {
  const [active, setActive] = useState("all");
  return (
    <div className="glib" data-active={active}>
      <div className="glib-chips" role="group" aria-label="Filter guides by topic">
        <button type="button" className={active === "all" ? "on" : ""} aria-pressed={active === "all"} onClick={() => setActive("all")}>All guides</button>
        {cats.map(([id, name, n]) => (
          <button type="button" key={id} className={active === id ? "on" : ""} aria-pressed={active === id} onClick={() => setActive(id)}>
            {name}<span>{n}</span>
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}
