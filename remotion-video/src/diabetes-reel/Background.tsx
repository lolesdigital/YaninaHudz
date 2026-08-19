import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { colors } from "./theme";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const drift = (speed: number, amplitude: number, offset: number) =>
    Math.sin((frame / durationInFrames) * Math.PI * 2 * speed + offset) * amplitude;

  const slowRotate = interpolate(frame, [0, durationInFrames], [0, 40]);

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: 900,
          background: colors.bgDeep,
          top: -420 + drift(0.6, 30, 0),
          left: -320 + drift(0.4, 20, 1),
          opacity: 0.9,
          transform: `rotate(${slowRotate}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: 700,
          background: colors.primary,
          opacity: 0.08,
          bottom: -300 + drift(0.5, 26, 2),
          right: -260 + drift(0.35, 18, 0.5),
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 340,
          height: 340,
          borderRadius: 60,
          background: colors.primary,
          opacity: 0.06,
          top: "38%",
          left: -120 + drift(0.7, 22, 3),
          transform: `rotate(${20 + slowRotate * 0.6}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};
