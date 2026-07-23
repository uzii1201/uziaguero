"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Home } from "@/components/sections/Home";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { Extras } from "@/components/sections/Extras";
import { Contact } from "@/components/sections/Contact";

const SECTION_MAP: Record<string, React.ComponentType<any>> = {
  home: Home,
  projects: Projects,
  stack: Stack,
  extras: Extras,
  contact: Contact,
};

export function Content({
  activeSection,
  onNavigate,
}: {
  activeSection: string;
  onNavigate: (section: string) => void;
}) {
  const Section = SECTION_MAP[activeSection] ?? Home;

  return (
    <main className="flex flex-1 items-center justify-center overflow-hidden py-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="w-full"
        >
          <Section onNavigate={onNavigate} />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
