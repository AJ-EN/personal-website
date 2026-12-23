import { ImageResponse } from "next/og";

export const alt = "Ayush Jangid — Independent Systems Builder";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          padding: "76px 88px",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top status row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "9999px",
              backgroundColor: "#f97316",
            }}
          />
          <span
            style={{
              fontSize: "18px",
              letterSpacing: "0.18em",
              color: "#8a8a93",
              textTransform: "uppercase",
            }}
          >
            JAIPUR, IN
          </span>
        </div>

        {/* Center identity block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "80px",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#fafafa",
            }}
          >
            Ayush Jangid
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 400,
              color: "#a1a1aa",
              letterSpacing: "-0.01em",
            }}
          >
            Independent Systems Builder
          </div>
        </div>

        {/* Bottom hairline and handle */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "1px",
              backgroundColor: "#202024",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "22px",
              color: "#8a8a93",
            }}
          >
            <span>@jangidaayus</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
