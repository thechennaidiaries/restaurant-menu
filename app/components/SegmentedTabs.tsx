"use client";

import { motion, AnimatePresence } from "framer-motion";

interface SegmentedTabsProps {
  activeTab: "must-try" | "full-menu";
  onTabChange: (tab: "must-try" | "full-menu") => void;
}

export default function SegmentedTabs({ activeTab, onTabChange }: SegmentedTabsProps) {
  return (
    <div
      className="relative flex items-center rounded-full p-1"
      style={{ backgroundColor: "#1A1A1A" }}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={activeTab}
          layoutId="tab-indicator"
          className="absolute inset-y-1 rounded-full"
          style={{
            backgroundColor: "#FFFFFF",
            left: activeTab === "must-try" ? "4px" : "calc(50% + 4px)",
            right: activeTab === "must-try" ? "calc(50% + 4px)" : "4px",
          }}
          initial={false}
          animate={{
            left: activeTab === "must-try" ? "4px" : "calc(50% + 4px)",
            right: activeTab === "must-try" ? "calc(50% + 4px)" : "4px",
          }}
          transition={{
            duration: 0.22,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
      </AnimatePresence>

      <button
        id="tab-must-try"
        onClick={() => onTabChange("must-try")}
        className="relative z-10 flex-1 py-2 text-sm font-semibold tracking-tight transition-colors duration-200"
        style={{
          color: activeTab === "must-try" ? "#000000" : "rgba(255,255,255,0.6)",
        }}
      >
        Must Try
      </button>

      <button
        id="tab-full-menu"
        onClick={() => onTabChange("full-menu")}
        className="relative z-10 flex-1 py-2 text-sm font-semibold tracking-tight transition-colors duration-200"
        style={{
          color: activeTab === "full-menu" ? "#000000" : "rgba(255,255,255,0.6)",
        }}
      >
        Full Menu
      </button>
    </div>
  );
}
