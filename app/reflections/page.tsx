import Link from "next/link";
import { reflections } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reflections · Aydos",
};

export default function ReflectionsPage() {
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
          Reflections
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            fontWeight: 300,
            lineHeight: 1.6,
          }}
        >
          Things I&apos;ve been thinking about. Unpolished on purpose.
        </p>
      </section>

      <div style={{ paddingBottom: "80px" }}>
        {reflections.map((r, i) => (
          <Link
            key={r.slug}
            href={`/reflections/${r.slug}`}
            style={{
              display: "block",
              padding: "28px 0",
              borderTop: i === 0 ? "1px solid var(--border)" : undefined,
              borderBottom: "1px solid var(--border)",
              transition: "opacity 0.15s",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "16px",
                marginBottom: "10px",
              }}
            >
              <h2
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "var(--fg)",
                  letterSpacing: "-0.01em",
                }}
              >
                {r.title}
              </h2>
              <span
                style={{
                  fontSize: "12px",
                  color: "var(--muted2)",
                  flexShrink: 0,
                }}
              >
                {r.date}
              </span>
            </div>
            <p
              style={{
                fontSize: "14px",
                color: "var(--fg2)",
                lineHeight: 1.65,
                fontWeight: 300,
                maxWidth: "560px",
              }}
            >
              {r.preview}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
