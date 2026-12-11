import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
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
          padding: "72px 80px",
          background: "linear-gradient(145deg, #050608 0%, #0d1016 70%, #141b24 100%)",
          color: "#F0F4F7",
          fontFamily: "sans-serif",
          border: "1px solid #2b343e",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#A9C9DA",
          }}
        >
          <span>FORGED IN LOGIC</span>
          <span>KL UNIVERSITY · B.TECH CSE</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 82, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 0.95 }}>
            AKSHAY DAMARLA.
          </div>
          <div style={{ fontSize: 30, color: "#97A1AB", maxWidth: 880, lineHeight: 1.35 }}>
            Product-Minded Software Engineer · Java, Spring Boot, PostgreSQL, React &amp; AWS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 44,
            borderTop: "1px solid #2b343e",
            paddingTop: 24,
            fontSize: 20,
            color: "#C5CED6",
          }}
        >
          <span>9.69 CGPA · 3rd Topper</span>
          <span>500+ DSA Problems</span>
          <span>AWS Certified</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
