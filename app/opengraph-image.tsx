import { ImageResponse } from "next/og";

export const alt = "Fahimeh Reshadati — Software Engineer";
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
          background: "#20243D",
          color: "#F7F5F2",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: "#F6B17A",
            fontSize: 22,
            letterSpacing: "0.18em",
          }}
        >
          FR
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 64, lineHeight: 1.1, maxWidth: 900 }}>
            Building Digital Experiences.
          </div>
          <div style={{ fontSize: 28, color: "#C0C3D1" }}>
            Fahimeh Reshadati · Software Engineer
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
