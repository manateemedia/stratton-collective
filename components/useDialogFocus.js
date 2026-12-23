"use client";
import { useEffect } from "react";

// Keyboard and screen reader support for the menu and the chat (Dec 23, 2026):
// focus moves into the open box, Tab stays inside it, and focus goes back to where it was when it closes.
const CAN = 'a[href],button:not([disabled]),input:not([tabindex="-1"]),select,textarea,iframe,[tabindex="0"]';
export default function useDialogFocus(open, box) {
  useEffect(() => {
    if (!open || !box.current) return;
    const before = document.activeElement;
    const el = box.current;
    if (!el.contains(before)) el.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key !== "Tab" || !box.current) return;
      const all = [...box.current.querySelectorAll(CAN)].filter((x) => x.getClientRects().length && getComputedStyle(x).visibility !== "hidden");
      if (!all.length) return;
      const now = document.activeElement;
      const inside = box.current.contains(now) && now !== box.current;
      if (!inside) { e.preventDefault(); (e.shiftKey ? all[all.length - 1] : all[0]).focus(); }
      else if (e.shiftKey && now === all[0]) { e.preventDefault(); all[all.length - 1].focus(); }
      else if (!e.shiftKey && now === all[all.length - 1]) { e.preventDefault(); all[0].focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      // Wait a moment: the button that opened the chat is only back on the page once the chat has closed.
      setTimeout(() => {
        if (document.activeElement && document.activeElement !== document.body) return;
        const back = before && before.isConnected && before !== document.body ? before : document.querySelector(".cq-launch");
        if (back) back.focus({ preventScroll: true });
      }, 0);
    };
  }, [open, box]);
}
