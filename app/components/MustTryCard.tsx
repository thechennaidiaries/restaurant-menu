"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MustTryItem } from "@/data/mustTry";

interface MustTryCardProps {
  item: MustTryItem;
  index: number;
  totalCards: number;
  isTop: boolean;
  dragOffset: number;
}

function getStackStyle(index: number) {
  const scales = [1, 0.97, 0.94];
  const translateYs = [0, 8, 16];
  const rotates = [0, -1, 1];

  const scale = scales[index] ?? 0.91;
  const translateY = translateYs[index] ?? 24;
  const rotate = rotates[index] ?? (index % 2 === 0 ? -1.5 : 1.5);

  return { scale, translateY, rotate };
}

export default function MustTryCard({
  item,
  index,
  isTop,
}: MustTryCardProps) {
  const { scale, translateY, rotate } = getStackStyle(index);

  return (
    <motion.div
      className="absolute"
      style={{
        width: "92%",
        height: "50dvh",
        borderRadius: "36px",
        overflow: "hidden",
        zIndex: 10 - index,
        willChange: "transform",
        transformOrigin: "center bottom",
      }}
      initial={{
        scale,
        y: translateY,
        rotate,
        opacity: index > 2 ? 0 : 1,
      }}
      animate={{
        scale,
        y: translateY,
        rotate,
        opacity: index > 2 ? 0 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 30,
        duration: 0.28,
      }}
    >
      <Image
        src={item.image}
        alt={`${item.title} at ${item.brand}`}
        fill
        className="object-cover"
        priority={index === 0}
        sizes="92vw"
      />
      {/* Bottom gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0) 65%)",
        }}
      />
      {/* Text content */}
      <div className="absolute bottom-0 left-0 right-0 p-8">
        <h2
          className="text-white font-bold leading-tight"
          style={{ fontSize: "26px", fontWeight: 700 }}
        >
          {item.title} at {item.brand}
        </h2>
        <p
          className="mt-2"
          style={{ color: "rgba(255,255,255,0.55)", fontSize: "15px", fontWeight: 500 }}
        >
          {item.location}
        </p>
      </div>
    </motion.div>
  );
}
