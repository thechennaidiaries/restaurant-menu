"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { fullMenu } from "@/data/fullMenu";
import MenuCard from "./MenuCard";

export default function FullMenuDeck() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = fullMenu.length;

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollLeft, clientWidth } = containerRef.current;
    
    // Calculate the item width based on 85vw card width + 16px gap
    const cardWidth = clientWidth * 0.85;
    const gap = 16;
    const itemWidth = cardWidth + gap;
    
    const index = Math.round(scrollLeft / itemWidth);
    setActiveIndex(Math.max(0, Math.min(index, total - 1)));
  };

  return (
    <div className="flex flex-col items-center w-full h-full justify-between">
      {/* Scrollable List Container */}
      <div className="relative flex items-center justify-center w-full flex-1">
        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="full-menu-scroll flex overflow-x-auto w-full"
          style={{
            gap: "16px",
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            overscrollBehaviorX: "contain",
            paddingLeft: "7.5vw",
            paddingRight: "7.5vw",
            alignItems: "center",
          }}
        >
          {fullMenu.map((category) => (
            <div
              key={category.id}
              style={{
                scrollSnapAlign: "center",
                scrollSnapStop: "always",
                flexShrink: 0,
              }}
            >
              <MenuCard category={category} />
            </div>
          ))}
        </div>
      </div>

      {/* Progress Bar with Orange Accent */}
      <div
        className="flex items-center justify-center"
        style={{
          marginTop: "16px",
          height: "20px",
        }}
      >
        <div className="relative w-24 h-[3px] bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 bottom-0 bg-[#FF5A1F] rounded-full"
            style={{ width: `${100 / total}%` }}
            animate={{ x: `${activeIndex * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>
      </div>
    </div>
  );
}
