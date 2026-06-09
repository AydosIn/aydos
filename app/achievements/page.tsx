import { achievements } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Achievements · Aydos",
};

const categoryColors: Record<string, string> = {
  Engineering: "#2d5be3",
  Product: "#059669",
  Personal: "#b45309",
  Finance: "#0891b2",
};

export default function AchievementsPage() {
  const years = Array.from(new Set(achievements.map((a) => a.date))).sort(
    (a, b) => Number(b) - Number(a)
  );

  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px" }}>
      <section style={{ padding: "72px 0 48px" }}>
        <h1
          style={{
            fontSize: "40px",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "var(--fg)",
            marginBottom: "10px",
          }}
        >
          Achievements
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            fontWeight: 300,
            lineHeight: 1.6,
          }}
        >
          Things I&apos;ve done, built, and learned. A record for myself as much as anyone.
        </p>
      </section>

      <div style={{ paddingBottom: "80px" }}>
        {years.map((year) => {
          const items = achievements.filter((a) => a.date === year);
          return (
            <div key={year} style={{ marginBottom: "48px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--muted2)",
                  }}
                >
                  {year}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: "1px",
                    background: "var(--border)",
                  }}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "10px",
                  gridTemplateColumns: "1fr",
                }}
              >
                {items.map((a) => {
                  const color = categoryColors[a.category] ?? "var(--muted2)";
                  return (
                    <div
                      key={a.title}
                      style={{
                        background: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "12px",
                        padding: a.featured ? "24px" : "18px 20px",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      {a.featured && (
                        <div
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            height: "3px",
                            background: color,
                          }}
                        />
                      )}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          gap: "16px",
                          marginBottom: "8px",
                        }}
                      >
                        <h3
                          style={{
                            fontSize: a.featured ? "16px" : "14px",
                            fontWeight: 700,
                            color: "var(--fg)",
                            lineHeight: 1.3,
                          }}
                        >
                          {a.title}
                        </h3>
                        <span
                          style={{
                            fontSize: "10px",
                            fontWeight: 500,
                            letterSpacing: "0.04em",
                            padding: "3px 10px",
                            borderRadius: "100px",
                            border: `1px solid ${color}30`,
                            background: `${color}12`,
                            color: color,
                            flexShrink: 0,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {a.category}
                        </span>
                      </div>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "var(--fg2)",
                          lineHeight: 1.65,
                          fontWeight: 300,
                        }}
                      >
                        {a.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
