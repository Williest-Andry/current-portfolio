import { ImageResponse } from "next/og";
import { profile } from "@/entities/profile";
import { SITE } from "@/shared/config";

export const alt = `${profile.fullName} | ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse ne peut pas lire les variables CSS : ces valeurs reprennent
// les tokens de globals.css (background, foreground, muted-foreground, success).
const COLORS = {
  background: "#f8fafc",
  foreground: "#020618",
  muted: "#62748e",
  success: "#00c950",
  onForeground: "#ffffff",
};

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 80,
        background: COLORS.background,
        color: COLORS.foreground,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 30,
          color: COLORS.muted,
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: 999,
            background: COLORS.success,
          }}
        />
        {profile.availability}
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 88,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.05,
          }}
        >
          {profile.fullName}
        </div>
        <div style={{ marginTop: 20, fontSize: 44, color: COLORS.muted }}>
          {`${profile.role} basé à ${profile.location}`}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "14px 32px",
            borderRadius: 999,
            background: COLORS.foreground,
            color: COLORS.onForeground,
            fontSize: 28,
          }}
        >
          Next.js · TypeScript · Node.js
        </div>
        <div style={{ fontSize: 28, color: COLORS.muted }}>
          {new URL(SITE.url).hostname}
        </div>
      </div>
    </div>,
    { ...size },
  );
}
