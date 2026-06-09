"use client";

import { useState } from "react";
import { books } from "@/lib/data";
import { Search, Star } from "lucide-react";

const genres = ["All", ...Array.from(new Set(books.map((b) => b.genre))).sort()];

function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={10}
          fill={i < n ? "currentColor" : "none"}
          style={{ color: i < n ? "#f59e0b" : "var(--border2)" }}
        />
      ))}
    </div>
  );
}

export default function BooksPage() {
  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = books.filter((b) => {
    const q = query.toLowerCase();
    const matchQ =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q);
    const matchG = activeGenre === "All" || b.genre === activeGenre;
    return matchQ && matchG;
  });

  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px" }}>
      <section style={{ padding: "72px 0 40px" }}>
        <h1
          style={{
            fontSize: "40px",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "var(--fg)",
            marginBottom: "10px",
          }}
        >
          Books
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            fontWeight: 300,
            lineHeight: 1.6,
            marginBottom: "32px",
          }}
        >
          Every book I&apos;ve read and actually thought about. {books.length} so far.
        </p>

        {/* Search */}
        <div
          style={{
            position: "relative",
            maxWidth: "340px",
            marginBottom: "20px",
          }}
        >
          <Search
            size={13}
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--muted2)",
              pointerEvents: "none",
            }}
          />
          <input
            type="text"
            placeholder="Search books..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 14px 9px 34px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              fontSize: "13px",
              background: "var(--card)",
              color: "var(--fg)",
              outline: "none",
              fontFamily: "inherit",
            }}
          />
        </div>

        {/* Genre filters */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setActiveGenre(g)}
              style={{
                fontSize: "11px",
                padding: "4px 12px",
                borderRadius: "100px",
                border: "1px solid",
                borderColor:
                  activeGenre === g ? "var(--fg)" : "var(--border2)",
                background: activeGenre === g ? "var(--fg)" : "transparent",
                color: activeGenre === g ? "var(--bg)" : "var(--muted)",
                fontWeight: 500,
                transition: "all 0.15s",
                fontFamily: "inherit",
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </section>

      <div style={{ paddingBottom: "80px" }}>
        {filtered.length === 0 && (
          <p style={{ fontSize: "14px", color: "var(--muted)", padding: "40px 0" }}>
            No books found.
          </p>
        )}
        {filtered.map((b) => {
          const open = expanded === b.title;
          return (
            <div
              key={b.title}
              style={{
                borderLeft: `3px solid ${open ? b.color : "var(--border)"}`,
                marginBottom: "2px",
                background: "var(--bg)",
                transition: "border-color 0.2s",
                cursor: "pointer",
              }}
              onClick={() => setExpanded(open ? null : b.title)}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 16px",
                  gap: "16px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      width: "36px",
                      height: "50px",
                      borderRadius: "4px",
                      background: b.color,
                      flexShrink: 0,
                      opacity: 0.85,
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "var(--fg)",
                        marginBottom: "3px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {b.title}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "5px" }}>
                      {b.author} · {b.year}
                    </div>
                    <Stars n={b.rating} />
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "10px",
                    padding: "3px 10px",
                    borderRadius: "100px",
                    border: "1px solid var(--border2)",
                    color: "var(--muted)",
                    flexShrink: 0,
                  }}
                >
                  {b.genre}
                </span>
              </div>

              {open && (
                <div style={{ padding: "0 16px 16px 68px" }}>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "var(--fg2)",
                      lineHeight: 1.75,
                      fontWeight: 300,
                      maxWidth: "500px",
                    }}
                  >
                    {b.note}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
