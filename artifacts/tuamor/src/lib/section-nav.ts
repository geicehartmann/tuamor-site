import { useEffect, useState } from "react";

const PENDING_KEY = "tuamor:pending-section";
export const NAV_SECTIONS = ["como-funciona", "um-gesto", "lista"];

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToSection(id: string, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return false;
  const header = document.getElementById("site-header");
  const offset = (header?.getBoundingClientRect().height ?? 76) + 8;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: smooth && !reduced() ? "smooth" : "auto" });
  return true;
}

/** Click handler for menu links on the home page. */
export function goToSection(e: React.MouseEvent, id: string, after?: () => void) {
  e.preventDefault();
  after?.();
  if (scrollToSection(id)) {
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${id}`);
  }
}

/** Used from other pages: remember the target, then navigate to the home page. */
export function rememberSection(id: string) {
  sessionStorage.setItem(PENDING_KEY, id);
}

/** On the home page: scroll to #hash or to a section remembered by another page. */
export function useInitialSectionScroll() {
  useEffect(() => {
    const pending = sessionStorage.getItem(PENDING_KEY);
    sessionStorage.removeItem(PENDING_KEY);
    const id = pending || window.location.hash.replace("#", "");
    if (!id) return;
    if (pending) history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${id}`);
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (scrollToSection(id, false) || tries > 20) window.clearInterval(timer);
    }, 80);
    // Re-align once after images/animations settle.
    const again = window.setTimeout(() => scrollToSection(id, false), 900);
    return () => { window.clearInterval(timer); window.clearTimeout(again); };
  }, []);
}

export function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return scrolled;
}
