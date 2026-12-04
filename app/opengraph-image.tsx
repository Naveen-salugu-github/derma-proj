import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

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
          background: "#1B1613",
          color: "#F3EEE7",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 6 }}>{site.tagline.toUpperCase()}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontFamily: "Georgia", fontStyle: "italic" }}>{site.name}</div>
          <div style={{ marginTop: 16, fontSize: 32, color: "#E7C7B8", maxWidth: 760 }}>
            Routines for the skin and hair concerns people actually live with.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
