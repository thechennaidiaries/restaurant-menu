"use client";

import Link from "next/link";

export default function ActionButton() {
  return (
    <Link
      href="https://swiy.co/restaurantmenu"
      target="_blank"
      rel="noopener noreferrer"
      className="flex justify-center w-full px-4"
      style={{ display: "flex", width: "100%", textDecoration: "none" }}
    >
      <div
        className="flex items-center justify-between cursor-pointer"
        style={{
          width: "92%",
          height: "82px",
          borderRadius: "22px",
          background: "linear-gradient(135deg, #4B39C3 0%, #3728A3 100%)",
          paddingLeft: "24px",
          paddingRight: "20px",
          boxShadow: "0 8px 24px rgba(55, 40, 163, 0.25)",
        }}
      >
        {/* Text Area */}
        <div className="flex flex-col justify-center">
          <span
            className="text-white"
            style={{
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "-0.01em",
            }}
          >
            Bored in Chennai?
          </span>
          <span
            style={{
              color: "rgba(255, 255, 255, 0.70)",
              fontSize: "11px",
              fontWeight: 500,
              marginTop: "4px",
              lineHeight: "1.35",
            }}
          >
            Checkout 200+ activities and sidequests in Chennai
          </span>
        </div>

        {/* Action Indicator Arrow */}
        <div
          className="flex items-center justify-center"
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.16)",
            color: "#FFFFFF",
            flexShrink: 0,
            marginLeft: "16px",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
