import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1F1B16",
          color: "#F2EDE4",
          fontSize: 15,
          letterSpacing: 1,
          border: "1px solid #6B5142",
        }}
      >
        VX
      </div>
    ),
    { ...size },
  );
}
