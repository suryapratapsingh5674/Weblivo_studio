import { ImageResponse } from "next/og";

export const alt = "Weblivo Studio — Build. Evolve. Grow.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          backgroundColor: "#101210",
          color: "#F4F4EF",
          fontFamily: "sans-serif",
          border: "1px solid rgba(244, 244, 239, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "6px",
                height: "34px",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "14px",
                  border: "2px solid rgba(244,244,239,0.5)",
                }}
              />
              <div
                style={{
                  width: "8px",
                  height: "23px",
                  backgroundColor: "#F4F4EF",
                }}
              />
              <div
                style={{
                  width: "8px",
                  height: "34px",
                  backgroundColor: "#B7F36B",
                }}
              />
            </div>
            <span
              style={{
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: "-0.03em",
              }}
            >
              Weblivo Studio
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#A1A69F",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                backgroundColor: "#B7F36B",
              }}
            />
            Independent Digital Studio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 600,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
            }}
          >
            Your Business Deserves a Better Website.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#A1A69F",
              maxWidth: "820px",
              lineHeight: 1.35,
            }}
          >
            Modern websites, custom business tools, and practical AI solutions
            that help businesses earn trust and grow online.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(244, 244, 239, 0.14)",
            paddingTop: "24px",
            fontSize: 18,
            color: "#A1A69F",
          }}
        >
          <span>Websites · Business Web Apps · AI &amp; Automation</span>
          <span style={{ color: "#B7F36B", fontWeight: 600 }}>
            Build. Evolve. Grow.
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
