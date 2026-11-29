import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/profile";

// Social share preview (LinkedIn, WhatsApp, X, Slack…). Generated once at build time.
export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const portrait = await readFile(join(process.cwd(), "public/images/thirugkumar-sriranganathan.png"));
const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;
// The site logo (same file as the favicon), embedded as an image.
const logo = await readFile(join(process.cwd(), "src/app/icon.svg"));
const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "radial-gradient(circle at 75% 20%, #134e4a 0%, #09090b 55%)",
          color: "#f4f4f5",
          padding: "72px 0 0 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingBottom: 72 }}>
          {/* Logo mark */}
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain <img> */}
          <img src={logoSrc} width={80} height={80} alt="" style={{ borderRadius: 18, border: "1px solid #27272a" }} />

          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, color: "#2dd4bf", letterSpacing: 1 }}>{profile.role.toUpperCase()}</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, marginTop: 12, maxWidth: 640 }}>
              {profile.name}
            </div>
            <div style={{ fontSize: 30, color: "#a1a1aa", marginTop: 24, maxWidth: 600, lineHeight: 1.35 }}>
              React · Next.js · TypeScript · Laravel
            </div>
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain <img> */}
        <img src={portraitSrc} width={520} height={500} alt="" style={{ alignSelf: "flex-end", marginRight: 40 }} />
      </div>
    ),
    size,
  );
}
