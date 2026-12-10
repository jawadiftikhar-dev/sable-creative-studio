"use client";

import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#F3F2EF",
          color: "#151515",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            padding: "clamp(24px, 6vw, 80px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
              borderBottom: "1px solid rgba(21,21,21,.16)",
              paddingBottom: 18,
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            <strong>Sable®</strong>
            <span>Unexpected error</span>
          </div>
          <div>
            <p
              style={{
                margin: 0,
                color: "#3857FF",
                fontSize: "clamp(70px, 18vw, 220px)",
                fontWeight: 700,
                lineHeight: 0.8,
                letterSpacing: "-0.08em",
              }}
            >
              Oops.
            </p>
            <h1
              style={{
                margin: "40px 0 0",
                maxWidth: 760,
                fontSize: "clamp(34px, 6vw, 80px)",
                lineHeight: 0.95,
                letterSpacing: "-0.055em",
              }}
            >
              Something broke. Not you.
            </h1>
            <p style={{ maxWidth: 420, color: "#5D5D57", lineHeight: 1.6, fontSize: 14 }}>
              An unexpected error interrupted the page. Try again, or head back to the studio.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
              <button
                type="button"
                onClick={reset}
                style={{
                  border: 0,
                  background: "#151515",
                  color: "#F3F2EF",
                  padding: "14px 20px",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                Try again
              </button>
              <Link
                href="/"
                style={{
                  border: "1px solid rgba(21,21,21,.24)",
                  color: "#151515",
                  padding: "14px 20px",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                Back home
              </Link>
            </div>
          </div>
          <p style={{ color: "#5D5D57", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {error.digest ? `Reference ${error.digest}` : "If this continues, hello@sable.studio"}
          </p>
        </main>
      </body>
    </html>
  );
}
