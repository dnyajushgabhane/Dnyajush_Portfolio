import { ImageResponse } from "next/og";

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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0C0D0F",
          padding: "64px",
          fontFamily: "sans-serif",
          border: "1px solid #262932",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 18px",
              borderRadius: "12px",
              border: "1px solid #262932",
              backgroundColor: "#131519",
              color: "#F3F4F6",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            <span style={{ color: "#F59E0B" }}>&gt;_</span>
            <span>DG</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              color: "#10B981",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            <span>Open to SDE-1 / Backend / Full-Stack</span>
          </div>
        </div>

        {/* Center Editorial Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "20px",
              color: "#F59E0B",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Backend &amp; Full-Stack Software Engineer • VIT Pune &apos;26 • IEEE Published Researcher
          </div>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              color: "#F3F4F6",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Dnyajush Gabhane
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#9CA3AF",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Scalable backend APIs, low-latency LiveKit WebRTC rooms, and zero-CLS full-stack platforms.
          </div>
        </div>

        {/* Bottom Telemetry Strip */}
        <div
          style={{
            display: "flex",
            gap: "20px",
          }}
        >
          {[
            { val: "99.27%", label: "ViT DeepFake Accuracy" },
            { val: "<200ms", label: "WebRTC SFU Latency" },
            { val: "0.00 CLS", label: "mundlepaints.in" },
            { val: "3 Papers", label: "IEEE Xplore & Scopus" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "18px 20px",
                borderRadius: "14px",
                border: "1px solid #262932",
                backgroundColor: "#131519",
              }}
            >
              <span
                style={{
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "#F59E0B",
                }}
              >
                {item.val}
              </span>
              <span
                style={{
                  fontSize: "16px",
                  color: "#9CA3AF",
                  marginTop: "4px",
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
