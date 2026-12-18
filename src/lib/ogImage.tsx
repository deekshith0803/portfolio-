import { ImageResponse } from "next/og";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

interface PortfolioOgOptions {
  readonly badge?: string;
  readonly title: string;
  readonly subtitle: string;
  readonly tags?: readonly string[];
  readonly domain?: string;
}

export function createPortfolioOgImage({
  badge = "PORTFOLIO",
  title,
  subtitle,
  tags = ["MERN Stack", "TypeScript", "AWS & Docker", "AI Integrations"],
  domain = "deekshith.site",
}: PortfolioOgOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#060608",
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(186, 230, 253, 0.16), transparent 45%), radial-gradient(circle at 82% 80%, rgba(56, 189, 248, 0.12), transparent 45%)",
          padding: "54px",
          fontFamily: "sans-serif",
          color: "#F5F5F7",
          position: "relative",
        }}
      >
        {/* Subtle frosted glass card */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 58px",
            borderRadius: "28px",
            backgroundColor: "rgba(15, 17, 23, 0.78)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 24px 80px rgba(0, 0, 0, 0.65)",
          }}
        >
          {/* Top bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 18px",
                borderRadius: "9999px",
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                fontSize: "18px",
                letterSpacing: "0.08em",
                color: "#BAE6FD",
                fontWeight: 600,
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  backgroundColor: "#34D399",
                }}
              />
              <span>{badge}</span>
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "22px",
                color: "#A1A1AA",
                fontWeight: 500,
              }}
            >
              {domain}
            </div>
          </div>

          {/* Center Title & Subtitle */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: title.length > 32 ? "50px" : "68px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.12,
                color: "#FFFFFF",
              }}
            >
              {title}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "28px",
                lineHeight: 1.35,
                color: "#D4D4D8",
                fontWeight: 400,
              }}
            >
              {subtitle}
            </div>
          </div>

          {/* Bottom Tech / Topic Pills + Domain */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              paddingTop: "24px",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              {tags.slice(0, 4).map((tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    padding: "8px 16px",
                    borderRadius: "10px",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    fontSize: "18px",
                    color: "#E4E4E7",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "18px",
                color: "#71717A",
              }}
            >
              Open to Remote & On-site Roles
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}
