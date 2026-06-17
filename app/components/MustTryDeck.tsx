"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import Image from "next/image";
import { mustTry, MustTryItem } from "@/data/mustTry";

// Shared card dimensions & radius
const CARD_RADIUS = 28;
const CARD_BORDER = "1px solid rgba(255,255,255,0.12)";

// Stack offsets — each back card shifts DOWN and scales slightly smaller
// This makes the stack clearly visible below the top card, like the reference
const STACK = [
  // index 0 = top card (handled separately)
  { scale: 0.96, y: 0, rotate: -7 }, // index 1 — first card behind (tilted left)
  { scale: 0.92, y: 0, rotate: 7 },  // index 2 — second card behind (tilted right)
];

function CardOverlay({ item }: { item: MustTryItem }) {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.50) 35%, transparent 65%)",
          pointerEvents: "none",
          borderRadius: `${CARD_RADIUS}px`,
        }}
      />
      <div className="absolute bottom-0 left-0 right-0" style={{ padding: "30px 28px" }}>
        <h2
          className="text-white leading-tight"
          style={{ fontSize: "24px", fontWeight: 700 }}
        >
          {item.title} at {item.brand}
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.55)",
            fontSize: "14px",
            fontWeight: 500,
            marginTop: "6px",
          }}
        >
          {item.location}
        </p>
      </div>
    </>
  );
}

function StackCard({ item, stackIndex }: { item: MustTryItem; stackIndex: number }) {
  const config = STACK[stackIndex - 1] ?? { scale: 0.82, y: 48, rotate: 0 };

  return (
    <motion.div
      className="absolute"
      style={{
        width: "88%",
        height: "50dvh",
        borderRadius: `${CARD_RADIUS}px`,
        overflow: "hidden",
        zIndex: 10 - stackIndex,
        border: CARD_BORDER,
        willChange: "transform",
        // Slightly darker tint on back cards so top card feels lifted
        filter: `brightness(${0.65 - stackIndex * 0.05})`,
      }}
      animate={{
        scale: config.scale,
        y: config.y,
        rotate: config.rotate,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 30 }}
    >
      <Image
        src={item.image}
        alt={`${item.title} at ${item.brand}`}
        fill
        className="object-cover"
        sizes="88vw"
        draggable={false}
      />
    </motion.div>
  );
}

function TopCard({
  item,
  onDismiss,
}: {
  item: MustTryItem;
  onDismiss: () => void;
}) {
  function handleDragEnd(_: unknown, info: PanInfo) {
    const power = Math.abs(info.offset.x) * 2 + Math.abs(info.offset.y);
    if (power > 80) onDismiss();
  }

  return (
    <motion.div
      key={item.id}
      drag
      dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
      dragElastic={0.72}
      onDragEnd={handleDragEnd}
      initial={{ scale: 1, y: 0, rotate: 0, opacity: 1 }}
      animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }}
      exit={{
        scale: 0.88,
        opacity: 0,
        transition: { duration: 0.26, ease: [0.4, 0, 0.2, 1] },
      }}
      whileDrag={{ scale: 1.02 }}
      className="absolute"
      style={{
        width: "88%",
        height: "50dvh",
        borderRadius: `${CARD_RADIUS}px`,
        overflow: "hidden",
        zIndex: 10,
        cursor: "grab",
        willChange: "transform",
        touchAction: "none",
        border: CARD_BORDER,
      }}
    >
      <Image
        src={item.image}
        alt={`${item.title} at ${item.brand}`}
        fill
        className="object-cover"
        priority
        sizes="88vw"
        draggable={false}
      />
      <CardOverlay item={item} />
    </motion.div>
  );
}

export default function MustTryDeck() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleDismiss = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % mustTry.length);
  }, []);

  const getItem = (offset: number) =>
    mustTry[(currentIndex + offset) % mustTry.length];

  const current = currentIndex + 1;
  const total = mustTry.length;

  return (
    <div className="flex flex-col items-center w-full h-full">
      {/* Card stack — container is tall enough to show peeking back cards */}
      <div
        className="relative flex items-start justify-center w-full"
        style={{ height: "50dvh" }}
      >
        {/* Back card 2 — deepest, most offset */}
        <StackCard item={getItem(2)} stackIndex={2} />
        {/* Back card 1 */}
        <StackCard item={getItem(1)} stackIndex={1} />
        {/* Top draggable card */}
        <AnimatePresence mode="popLayout">
          <TopCard
            key={currentIndex}
            item={getItem(0)}
            onDismiss={handleDismiss}
          />
        </AnimatePresence>
      </div>

      {/* Progress */}
      <div
        className="flex items-center justify-center"
        style={{
          marginTop: "16px",
          fontSize: "13px",
          fontWeight: 500,
          letterSpacing: "0.08em",
          color: "rgba(255,255,255,0.4)",
        }}
      >
        <span style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>
          {String(current).padStart(2, "0")}
        </span>
        <span style={{ color: "rgba(255,255,255,0.18)", margin: "0 12px" }}>
          —
        </span>
        <span>{String(total).padStart(2, "0")}</span>
      </div>
    </div>
  );
}
