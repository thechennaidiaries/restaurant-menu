"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SegmentedTabs from "./components/SegmentedTabs";
import MustTryDeck from "./components/MustTryDeck";
import FullMenuDeck from "./components/FullMenuDeck";
import ActionButton from "./components/ActionButton";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"must-try" | "full-menu">("must-try");

  return (
    <main
      className="relative flex flex-col"
      style={{
        height: "100dvh",
        width: "100%",
        backgroundColor: "#000000",
        overflow: "hidden",
      }}
    >
      {/* TOP SECTION — 10% */}
      <div
        className="flex flex-col justify-end"
        style={{
          height: "10dvh",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingBottom: "8px",
        }}
      >
        <div className="flex flex-col">
          <h1
            className="text-white leading-tight"
            style={{ fontSize: "22px", fontWeight: 700 }}
          >
            The Grand Bites
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: "13px",
              fontWeight: 500,
              marginTop: "2px",
            }}
          >
            Discover the menu
          </p>
        </div>
      </div>

      {/* SEGMENTED CONTROL */}
      <div style={{ paddingLeft: "24px", paddingRight: "24px", paddingTop: "12px" }}>
        <SegmentedTabs activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* GAP */}
      <div style={{ height: "2dvh" }} />

      {/* MAIN CONTENT */}
      <div
        className="relative flex-1"
        style={{
          // overflow visible so stacked back-cards can peek below the top card
          overflow: activeTab === "must-try" ? "visible" : "hidden",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {activeTab === "must-try" ? (
            <motion.div
              key="must-try"
              className="absolute inset-0 flex items-start justify-center"
              style={{ overflow: "visible" }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            >
              <MustTryDeck />
            </motion.div>
          ) : (
            <motion.div
              key="full-menu"
              className="absolute inset-0 flex items-center"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            >
              <FullMenuDeck />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* BOTTOM ACTION AREA — 18% */}
      <div
        className="flex items-center justify-center"
        style={{ height: "18dvh" }}
      >
        <ActionButton />
      </div>
    </main>
  );
}
