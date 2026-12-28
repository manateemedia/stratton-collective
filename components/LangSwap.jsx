"use client";
import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Spanish pages live under /es. English page -> its Spanish twin; any other page goes to the Spanish home.
const PAIRS = { "/": "/es", "/pricing": "/es/precios" };
export const isEs = (p) => p === "/es" || (p || "").startsWith("/es/");

// Shows the English or the Spanish header, footer and buttons, by address.
export function LangSwap({ en = null, es = null }) {
  const spanish = isEs(usePathname());
  useEffect(() => { document.documentElement.lang = spanish ? "es" : "en"; }, [spanish]);
  return spanish ? es : en;
}

// The English / Español switch in the header.
export function LangLink() {
  const path = usePathname();
  const spanish = isEs(path);
  const to = spanish ? (Object.keys(PAIRS).find((k) => PAIRS[k] === path) || "/") : (PAIRS[path] || "/es");
  return <Link className="lang-link" href={to} hrefLang={spanish ? "en" : "es"} lang={spanish ? "en" : "es"}>{spanish ? "English" : "Español"}</Link>;
}
