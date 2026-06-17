"use client";

import { MenuCategory } from "@/data/fullMenu";

interface MenuCardProps {
  category: MenuCategory;
}

export default function MenuCard({ category }: MenuCardProps) {
  return (
    <div
      className="flex flex-col"
      style={{
        width: "85vw",
        height: "50dvh",
        borderRadius: "36px",
        backgroundColor: "#121212",
        padding: "32px",
        flexShrink: 0,
      }}
    >
      {/* Category Title */}
      <h2
        className="text-white"
        style={{
          fontSize: "28px",
          fontWeight: 700,
          letterSpacing: "0.12em",
          flexShrink: 0,
        }}
      >
        {category.category}
      </h2>

      {/* Top Divider */}
      <div
        style={{
          height: "1px",
          backgroundColor: "rgba(255,255,255,0.08)",
          marginTop: "20px",
          marginBottom: "4px",
          flexShrink: 0,
        }}
      />

      {/* Scrollable Items — invisible scrollbar via CSS class */}
      <div className="menu-scroll flex-1 overflow-y-auto">
        <div style={{ paddingTop: "4px", paddingBottom: "4px" }}>
          {category.items.map((item, idx) => (
            <div key={idx}>
              <div
                className="flex items-center justify-between"
                style={{ paddingTop: "12px", paddingBottom: "12px" }}
              >
                <span
                  className="text-white"
                  style={{
                    fontSize: "17px",
                    fontWeight: 500,
                    lineHeight: 1.35,
                    flex: 1,
                    paddingRight: "16px",
                  }}
                >
                  {item.name}
                </span>
                <span
                  style={{
                    fontSize: "17px",
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.75)",
                    flexShrink: 0,
                  }}
                >
                  ₹{item.price}
                </span>
              </div>
              {idx < category.items.length - 1 && (
                <div
                  style={{
                    height: "1px",
                    backgroundColor: "rgba(255,255,255,0.06)",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
