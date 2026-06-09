import Link from "next/link";
import { reflections, books, achievements } from "@/lib/data";
import { ArrowRight } from "lucide-react";

function SectionHeader({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        marginBottom: "20px",
      }}
    >
      <h2
        style={{
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--muted2)",
        }}
      >
        {label}
      </h2>
      <Link
        href={href}
        style={{
          fontSize: "12px",
          color: "var(--muted)",
          display: "inline-flex",
          alignItems: "center",
          gap: "4px",
          transition: "color 0.15s",
        }}
      >
        View all <ArrowRight size={11} />
      </Link>
    </div>
  );
}

export default function HomePage() {
  const latestReflections = reflections.slice(0, 3);
  const latestBooks = books.slice(0, 4);
  const featuredAchievements = achievements.filter((a) => a.featured);

  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px" }}>
      {/* Hero */}
      <section style={{ padding: "80px 0 64px" }}>
        <p
          style={{
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--muted2)",
            marginBottom: "20px",
          }}
        >
          Aydos Nurlanovich
        </p>
        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "var(--fg)",
            lineHeight: 1.1,
            marginBottom: "24px",
            maxWidth: "560px",
          }}
        >
          Builder, reader,
          <br />
          occasional thinker.
        </h1>
        <p
          style={{
            fontSize: "16px",
            color: "var(--fg2)",
            lineHeight: 1.7,
            maxWidth: "480px",
            fontWeight: 300,
          }}
        >
          There is nothing better than getting to know another soul. So I built
          this. A place for my reflections, the books that shaped how I think,
          and the things I&apos;ve made.
        </p>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid var(--border)", marginBottom: "64px" }} />

      {/* Reflections */}
      <section style={{ marginBottom: "64px" }}>
        <SectionHeader label="Reflections" href="/reflections" />
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {latestReflections.map((r) => (
            <Link
              key={r.slug}
              href={`/reflections/${r.slug}`}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "16px",
                padding: "14px 0",
                borderBottom: "1px solid var(--border)",
                transition: "opacity 0.15s",
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 500,
                  color: "var(--fg)",
                }}
              >
                {r.title}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  color: "var(--muted2)",
                  flexShrink: 0,
                }}
              >
                {r.date}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Books */}
      <section style={{ marginBottom: "64px" }}>
        <SectionHeader label="Recently Read" href="/books" />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "10px",
          }}
        >
          {latestBooks.map((b) => (
            <Link
              key={b.title}
              href="/books"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "16px",
                display: "block",
                transition: "border-color 0.15s, transform 0.15s",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "4px",
                  borderRadius: "2px",
                  background: b.color,
                  marginBottom: "12px",
                }}
              />
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "var(--fg)",
                  marginBottom: "4px",
                  lineHeight: 1.3,
                }}
              >
                {b.title}
              </div>
              <div
                style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 300 }}
              >
                {b.author}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section style={{ marginBottom: "80px" }}>
        <SectionHeader label="Achievements" href="/achievements" />
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {featuredAchievements.map((a) => (
            <div
              key={a.title}
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "16px",
                  marginBottom: "8px",
                }}
              >
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--fg)",
                    lineHeight: 1.3,
                  }}
                >
                  {a.title}
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    background: "var(--bg2)",
                    border: "1px solid var(--border)",
                    borderRadius: "100px",
                    padding: "2px 10px",
                    color: "var(--muted)",
                    flexShrink: 0,
                    fontWeight: 500,
                    letterSpacing: "0.04em",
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
          ))}
        </div>
      </section>
    </div>
  );
}
