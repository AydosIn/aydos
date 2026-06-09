import Link from "next/link";
import { reflections } from "@/lib/data";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = reflections.find((r) => r.slug === slug);
  return { title: post ? `${post.title} · Aydos` : "Not found" };
}

export function generateStaticParams() {
  return reflections.map((r) => ({ slug: r.slug }));
}

export default async function ReflectionPost({ params }: Props) {
  const { slug } = await params;
  const post = reflections.find((r) => r.slug === slug);
  if (!post) notFound();

  const paragraphs = post.body.trim().split("\n\n");

  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px" }}>
      <article style={{ maxWidth: "580px", padding: "72px 0 80px" }}>
        <Link
          href="/reflections"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "13px",
            color: "var(--muted)",
            marginBottom: "48px",
            transition: "color 0.15s",
          }}
        >
          <ArrowLeft size={13} />
          Reflections
        </Link>

        <p
          style={{
            fontSize: "12px",
            color: "var(--muted2)",
            marginBottom: "12px",
            fontWeight: 300,
          }}
        >
          {post.date}
        </p>
        <h1
          style={{
            fontSize: "clamp(26px, 4vw, 34px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "var(--fg)",
            lineHeight: 1.15,
            marginBottom: "40px",
          }}
        >
          {post.title}
        </h1>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {paragraphs.map((p, i) => (
            <p
              key={i}
              style={{
                fontSize: "16px",
                color: "var(--fg2)",
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              {p}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
