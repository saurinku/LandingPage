import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Link preview image used by WhatsApp, X, Facebook, LinkedIn and others.
export const alt = "Saurinku — Your Speed";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const file = readFileSync(
    join(process.cwd(), "public/Saurinku-Logos/social-profile/Saurinku-Profile-Master-dark-square.png")
  );
  const src = `data:image/png;base64,${file.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
          padding: 64,
          background: "#050607",
          backgroundImage:
            "radial-gradient(60% 80% at 80% 0%, rgba(61,220,151,0.22), transparent 70%)",
        }}
      >
        <img src={src} width={330} height={330} style={{ borderRadius: 36 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#3ddc97",
            }}
          >
            One group. Five businesses.
          </div>
          <div
            style={{
              fontSize: 62,
              lineHeight: 1.05,
              color: "#f3f7f4",
              maxWidth: 620,
            }}
          >
            Everything you need, at Saurinku speed.
          </div>
          <div style={{ fontSize: 26, color: "#95a29b", marginTop: 8 }}>saurinku.com</div>
        </div>
      </div>
    ),
    size
  );
}
