import { ImageResponse } from "next/og";

export const alt = "Elton Souza — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#0f172a",
          color: "#e5e7eb",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "center",
          padding: "72px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            background: "#22d3ee",
            borderRadius: "999px",
            height: "320px",
            opacity: 0.14,
            position: "absolute",
            right: "-90px",
            top: "-90px",
            width: "320px",
          }}
        />
        <div
          style={{
            background: "#a78bfa",
            borderRadius: "999px",
            bottom: "-120px",
            height: "380px",
            left: "-120px",
            opacity: 0.13,
            position: "absolute",
            width: "380px",
          }}
        />
        <div style={{ color: "#22d3ee", display: "flex", fontSize: 30 }}>
          &lt;Dev /&gt;
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 82,
            fontWeight: 700,
            marginTop: 28,
          }}
        >
          Elton Souza
        </div>
        <div
          style={{
            color: "#94a3b8",
            display: "flex",
            fontSize: 35,
            marginTop: 20,
          }}
        >
          Software Engineer · Front-end · Performance
        </div>
      </div>
    ),
    size
  );
}
