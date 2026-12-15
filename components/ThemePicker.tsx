"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const options = [
  { value: "light", label: "Aydınlık mod", Icon: Sun },
  { value: "dark", label: "Karanlık mod", Icon: Moon },
] as const;

function applyTheme(value: Theme) {
  document.documentElement.dataset.theme = value;
}

export default function ThemePicker() {
  const [active, setActive] = useState<Theme>("light");

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let choice: string | null = null;
      try {
        choice = localStorage.getItem("ayas-theme");
      } catch {
        // In restricted browsers keep the current tab's selection.
        choice = document.documentElement.dataset.theme ?? null;
      }
      const theme = choice === "light" || choice === "dark"
        ? choice : media.matches ? "dark" : "light";
      applyTheme(theme);
      setActive(theme);
    }
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function choose(value: Theme) {
    applyTheme(value);
    setActive(value);
    try {
      localStorage.setItem("ayas-theme", value);
    } catch {
      // A blocked storage write must not prevent changing the theme.
    }
  }

  return (
    <div className="theme-picker" role="group" aria-label="Görünüm">
      {options.map(({ value, label, Icon }) => (
        <button
          type="button"
          key={value}
          title={label}
          aria-label={label}
          aria-pressed={active === value}
          onClick={() => choose(value)}
        >
          <Icon aria-hidden="true" size={20} strokeWidth={2} />
        </button>
      ))}
    </div>
  );
}
