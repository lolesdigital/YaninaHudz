import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { colors } from "../theme";

/**
 * Background runs the whole scene: dots parallax diagonally a few px over
 * the scene's duration, and the big soft circles "breathe" (scale 1 -> 1.03)
 * on a slow sinusoid so nothing ever looks frozen.
 */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const parallax = interpolate(frame, [0, durationInFrames], [0, 15], {
    extrapolateRight: "clamp",
  });

  const breathe = 1 + Math.sin((frame / 90) * Math.PI * 2) * 0.015;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${colors.bgTextureDot} 1.6px, transparent 1.6px)`,
          backgroundSize: "34px 34px",
          backgroundPosition: `${parallax}px ${parallax}px`,
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          borderRadius: 820,
          background: colors.accentSoft,
          opacity: 0.55,
          top: -360,
          left: -280,
          transform: `scale(${breathe})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 640,
          height: 640,
          borderRadius: 640,
          background: colors.accentSoft,
          opacity: 0.45,
          bottom: -300,
          right: -240,
          transform: `scale(${2 - breathe})`,
        }}
      />
    </AbsoluteFill>
  );
};
