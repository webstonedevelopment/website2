import { ImageResponse } from "next/og";

export const alt = "Webstrakt - All-in-one marketing studio";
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
          backgroundColor: "#0b0b0c",
          padding: "72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            left: 360,
            width: 640,
            height: 640,
            borderRadius: 999,
            background: "rgba(245,181,68,0.18)",
            filter: "blur(120px)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              border: "2px solid rgba(244,243,239,0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{ width: 13, height: 13, borderRadius: 4, background: "#f5b544" }}
            />
          </div>
          <div style={{ color: "#f4f3ef", fontSize: 30, fontWeight: 600 }}>
            Webstrakt
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              color: "#f4f3ef",
              fontSize: 82,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: -2,
              maxWidth: 920,
            }}
          >
            <span>You never have to see a</span>
            <span style={{ color: "#f5b544" }}>dashboard.</span>
          </div>
          <div
            style={{
              marginTop: 28,
              color: "rgba(244,243,239,0.6)",
              fontSize: 30,
              maxWidth: 800,
            }}
          >
            Web, SEO, brand and social. One small studio handles all of it.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
