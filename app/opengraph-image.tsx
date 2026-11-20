import { ImageResponse } from "next/og";

export const alt = "Xujun (Noah) Wang";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#0a0a0a",
          color: "#ffffff",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 64 }}>Xujun (Noah) Wang</div>
        <div style={{ fontSize: 28, color: "#dadbdf", marginTop: 12 }}>Junior software developer</div>
      </div>
    ),
    { ...size },
  );
}
