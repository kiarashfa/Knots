import { Moon, Sun } from "lucide-react";
import styles from "./ThemeToggle.module.css";

/** The page ground of each theme, which the browser bar (theme-color) and the web manifest repeat. */
export const THEME_COLOR = { light: "#f6f6f3", dark: "#14171c" };

/**
 * Runs in <head> before first paint so the right theme shows without a flash: the saved choice,
 * else the system's. It also points the theme-color metas at the page's colour.
 */
export const THEME_SCRIPT = `try{var s=localStorage.getItem("theme"),d=s?s==="dark":matchMedia("(prefers-color-scheme: dark)").matches,c=${JSON.stringify(THEME_COLOR)};document.documentElement.dataset.theme=d?"dark":"light";document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=d?c.dark:c.light})}catch(e){}`;

function toggle() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((m) => (m.content = THEME_COLOR[next]));
  try {
    localStorage.setItem("theme", next);
  } catch {
    // private mode: the choice just lasts for this page
  }
}

/** The sun and moon trade places: one sinks below the horizon while the other rises. Pure CSS off `html[data-theme]`. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label="Switch between light and dark theme"
    >
      <Sun className={styles.sun} size={18} aria-hidden />
      <Moon className={styles.moon} size={18} aria-hidden />
    </button>
  );
}
