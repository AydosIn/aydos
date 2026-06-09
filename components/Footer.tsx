import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "32px 24px",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "780px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <span style={{ fontSize: "13px", color: "var(--muted)" }}>
          Aydos · {new Date().getFullYear()}
        </span>
        <div style={{ display: "flex", gap: "20px" }}>
          {[
            { label: "GitHub", href: "https://github.com" },
            { label: "Twitter", href: "https://twitter.com" },
            { label: "Telegram", href: "https://t.me" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: "13px",
                color: "var(--muted)",
                transition: "color 0.15s",
              }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
