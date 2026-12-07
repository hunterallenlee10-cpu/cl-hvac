import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "C.L. Hibbard Plumbing, Heating & Air Conditioning. We will fix it after others have tried.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [poster, logo, serif, sans] = await Promise.all([
    // AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it.
    readFile(join(process.cwd(), "public/media/generated/gen-02-radiator-steam-winter-window-hero-poster.jpg"), "base64"),
    readFile(join(process.cwd(), "public/images/raw/00-logo-logo-oval-sun-drop-snowflake.png"), "base64"),
    readFile(join(process.cwd(), "assets/fonts/Newsreader-SemiBold-72.ttf")),
    readFile(join(process.cwd(), "assets/fonts/PublicSans-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0B1633" }}>
        <img
          src={`data:image/jpeg;base64,${poster}`}
          width={1200}
          height={675}
          alt=""
          style={{ position: "absolute", top: -22, left: 0, width: 1200, height: 675, objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, background: "rgba(11, 22, 51, 0.8)", display: "flex" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: "64px 72px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <img src={`data:image/png;base64,${logo}`} width={150} height={106} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: "Newsreader", fontSize: 40, color: "#F5F1E8" }}>C.L. Hibbard</div>
              <div style={{ fontFamily: "Public Sans", fontSize: 22, color: "#ABB1BF", marginTop: 4 }}>
                Plumbing, Heating & Air Conditioning
              </div>
            </div>
          </div>
          <div style={{ display: "flex", width: 40, height: 2, background: "#E2A93B", marginTop: 72 }} />
          <div
            style={{
              fontFamily: "Newsreader",
              fontSize: 76,
              lineHeight: 1.04,
              color: "#F5F1E8",
              marginTop: 24,
              maxWidth: 980,
              letterSpacing: -1,
            }}
          >
            We will fix it after others have tried.
          </div>
          <div style={{ display: "flex", fontFamily: "Public Sans", fontSize: 26, color: "#2EC1A7", marginTop: "auto" }}>
            Hyattsville, MD · (301) 864-4646
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: serif, weight: 600, style: "normal" },
        { name: "Public Sans", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
