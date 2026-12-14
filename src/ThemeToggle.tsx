import { useEffect, useState } from "react";

const KEY = "sadrobot-theme";
const systemLight = () => !!window.matchMedia?.("(prefers-color-scheme: light)").matches;
const effective = () => {
  const t = document.documentElement.dataset.theme;
  return t === "light" || t === "dark" ? t : systemLight() ? "light" : "dark";
};

// Same contract as sadrobot.eu/theme.js: explicit choice in localStorage "sadrobot-theme" and <html data-theme>;
// without one the system preference decides (the CSS handles that). Button shows ☀ in dark, ☾ in light.
export function ThemeToggle() {
  const [cur, setCur] = useState<"light" | "dark">(effective);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: light)");
    const h = () => setCur(effective());
    mq?.addEventListener?.("change", h);
    return () => mq?.removeEventListener?.("change", h);
  }, []);
  const toggle = () => {
    const next = effective() === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch { /* storage blocked */ }
    setCur(next);
  };
  const label = cur === "dark" ? "Light mode" : "Dark mode";
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-pressed={cur === "light"} aria-label={label} title={label}>
      <span className="tt-sun" aria-hidden="true">☀</span><span className="tt-moon" aria-hidden="true">☾</span>
    </button>
  );
}
