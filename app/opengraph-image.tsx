import { ImageResponse } from "next/og";

export const alt = "Ayush Jangid";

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
          backgroundColor: "#faf9f6",
          padding: "84px 92px",
          color: "#141413",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginTop: "80px",
          }}
        >
          <div
            style={{
              fontSize: "84px",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#141413",
            }}
          >
            Ayush Jangid
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 400,
              color: "#44403c",
              letterSpacing: "-0.01em",
            }}
          >
            EvoSell Automation Services &amp; Applied Field Software
          </div>
        </div>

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
              backgroundColor: "#e6e3dc",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "24px",
              color: "#6b665f",
            }}
          >
            Jaipur, India · @jangidaayus
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
