"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/navigation";
import { useTheme } from "@/hooks/useTheme";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/components/sections/Home";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { Extras } from "@/components/sections/Extras";
import { Contact } from "@/components/sections/Contact";

function currentSectionId() {
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
    return NAV_ITEMS[NAV_ITEMS.length - 1].id;
  }

  const anchor = window.innerHeight * 0.3;
  let active = NAV_ITEMS[0].id;

  for (const item of NAV_ITEMS) {
    const section = document.getElementById(item.id);
    if (section && section.getBoundingClientRect().top <= anchor) {
      active = item.id;
    }
  }

  return active;
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState(NAV_ITEMS[0].id);
  const pending = useRef(false);
  const pendingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const unlock = useCallback(() => {
    pending.current = false;
    if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    setActiveSection(currentSectionId());
  }, []);

  const navigateTo = useCallback((id: string) => {
    pending.current = true;
    setActiveSection(id);
    if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    pendingTimeout.current = setTimeout(unlock, 1500);
  }, [unlock]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!pending.current) setActiveSection(currentSectionId());
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("scrollend", unlock);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", unlock);
      if (frame) cancelAnimationFrame(frame);
      if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    };
  }, [unlock]);

  return { activeSection, navigateTo };
}

export default function PortfolioPage() {
  const { activeSection, navigateTo } = useActiveSection();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar
        activeSection={activeSection}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="flex-grow-1">
        <Home />
        <Projects />
        <Stack />
        <Extras />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
