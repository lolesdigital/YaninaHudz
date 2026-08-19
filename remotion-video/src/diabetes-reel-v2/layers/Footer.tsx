import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { colors, fontFamilyHeading, fontFamilyBody } from "../theme";

type FooterProps = {
  logoSrc?: string;
  delay?: number;
};

export const Footer: React.FC<FooterProps> = ({ logoSrc = "", delay = 40 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18 },
  });

  const translateY = (1 - enter) * 10;
  const opacity = enter;

  const breathe = interpolate(
    Math.sin((frame / 60) * Math.PI * 2),
    [-1, 1],
    [0.9, 1]
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 66,
        left: 0,
        right: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 56,
          background: colors.panel,
          border: `2px solid ${colors.accent}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          opacity: breathe,
          flexShrink: 0,
        }}
      >
        {logoSrc ? (
          <Img
            src={staticFile(logoSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <span
            style={{
              fontFamily: fontFamilyHeading,
              fontWeight: 800,
              fontSize: 20,
              color: colors.text,
            }}
          >
            DZ
          </span>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
        <span
          style={{
            fontFamily: fontFamilyHeading,
            fontWeight: 800,
            fontSize: 24,
            color: colors.text,
          }}
        >
          Dra. Daniela Zabala
        </span>
        <span
          style={{
            fontFamily: fontFamilyBody,
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: 1.5,
            color: colors.textSoft,
          }}
        >
          DIABETES Y SALUD
        </span>
      </div>
    </div>
  );
};
