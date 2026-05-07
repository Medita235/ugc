import { ImageResponse } from "next/og"

export const runtime = "edge"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const title = searchParams.get("title") || "AdFoundry"
    const description = searchParams.get("description") || "Find It. Film It. Ship It."

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #0F0A1E 0%, #1A1038 50%, #0F0A1E 100%)",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-50%",
              left: "-25%",
              width: "80%",
              height: "80%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(108,63,255,0.15) 0%, transparent 70%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-30%",
              right: "-20%",
              width: "60%",
              height: "60%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,107,53,0.1) 0%, transparent 70%)",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="12" fill="#6C3FFF" />
              <path d="M16 14h10a6 6 0 010 12h-4v8h-6V14z" fill="white" />
              <circle cx="32" cy="20" r="6" fill="#FF6B35" />
            </svg>
            <span style={{ fontSize: 36, fontWeight: 700, color: "white", letterSpacing: "-0.5px" }}>
              AdFoundry
            </span>
          </div>
          <h1
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: "white",
              textAlign: "center",
              lineHeight: 1.1,
              letterSpacing: "-1px",
              maxWidth: "800px",
              margin: "0 0 16px",
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: 28,
              color: "#A0A0B8",
              textAlign: "center",
              lineHeight: 1.4,
              maxWidth: "600px",
              margin: 0,
            }}
          >
            {description}
          </p>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        emoji: "twemoji",
      }
    )
  } catch {
    return new Response("Failed to generate OG image", { status: 500 })
  }
}
