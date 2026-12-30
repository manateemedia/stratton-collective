"use client";
import { useEffect, useState } from "react";
import { META_OPT_OUT } from "@/lib/metaPages";

export default function MetaOptOut() {
  const [off, setOff] = useState(false);
  useEffect(() => { try { setOff(localStorage.getItem(META_OPT_OUT) === "1"); } catch {} }, []);
  const flip = () => {
    const next = !off;
    try { next ? localStorage.setItem(META_OPT_OUT, "1") : localStorage.removeItem(META_OPT_OUT); setOff(next); } catch {}
  };
  return (
    <p>
      <button type="button" className="btn btn-call" onClick={flip}>{off ? "Allow Facebook and Instagram tracking" : "Turn off Facebook and Instagram tracking"}</button>
      <br /><span role="status" className="small muted">{off ? "Tracking is off in this browser." : "Tracking is on in this browser, unless your browser already blocks it."}</span>
    </p>
  );
}
