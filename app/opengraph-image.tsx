import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Velvex Labs — Design and engineering, one discipline";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          backgroundColor: "#F2EDE4",
          border: "1px solid #C9BEA8",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#5C644C",
          }}
        >
          <span>Velvex Labs</span>
          <span style={{ color: "#625C55" }}>velvexlabs.in</span>
        </div>

        <div
          style={{
            fontSize: 72,
            lineHeight: 1.06,
            color: "#1F1B16",
            maxWidth: 960,
          }}
        >
          Design and engineering, one discipline.
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #C9BEA8",
            paddingTop: 28,
            fontSize: 22,
            color: "#625C55",
          }}
        >
          <span>Brand Systems · Web Architecture · Custom Applications</span>
          <span style={{ color: "#6B5142" }}>hello@velvexlabs.in</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
