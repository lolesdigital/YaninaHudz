import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { colors, fontFamilyBody } from "../theme";
import { ImageIcon } from "../icons";

type IllustrationProps = {
  x: number;
  y: number;
  scale: number;
  imageSrc: string;
  caption: string;
  icon?: React.ReactNode;
  width?: number;
  height?: number;
  delay?: number;
  from?: "bottom" | "none";
  top: number;
  left: number;
};

/**
 * MIDDLE layer slot for a Higgsfield cutout illustration.
 * Renders the real cutout (from /public) once `imageSrc` is set;
 * until then shows a soft placeholder card labelled with what to generate,
 * so the composition previews correctly in the studio right away.
 */
export const Illustration: React.FC<IllustrationProps> = ({
  x,
  y,
  scale,
  imageSrc,
  caption,
  icon,
  width = 560,
  height = 560,
  delay = 0,
  from = "bottom",
  top,
  left,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, mass: 0.7, stiffness: 110 },
  });

  const translateY = from === "bottom" ? (1 - enter) * 70 : 0;
  const opacity = Math.min(1, enter * 1.3);

  return (
    <div
      style={{
        position: "absolute",
        top: top + y,
        left: left + x,
        width,
        height,
        transform: `translateY(${translateY}px) scale(${scale * Math.max(enter, 0.001)})`,
        transformOrigin: "center",
        opacity,
      }}
    >
      {imageSrc ? (
        <Img
          src={staticFile(imageSrc)}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 40,
            border: `2.5px dashed ${colors.accent}66`,
            background: colors.panel + "AA",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            padding: 30,
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 84,
              background: colors.accentSoft,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon ?? <ImageIcon size={38} color={colors.accent} />}
          </div>
          <div
            style={{
              fontFamily: fontFamilyBody,
              fontWeight: 600,
              fontSize: 20,
              color: colors.textSoft,
              lineHeight: 1.35,
            }}
          >
            {caption}
          </div>
        </div>
      )}
    </div>
  );
};
