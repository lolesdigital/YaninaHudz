import React from "react";
import { AbsoluteFill } from "remotion";
import { colors } from "../theme";

/**
 * Fixed background, identical on every scene: soft off-white/celeste with a
 * subtle dot texture and two static, very low-opacity soft shapes for depth.
 * No motion here on purpose — the brief asks for calm, not energy.
 */
export const Background: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${colors.bgTextureDot} 1.6px, transparent 1.6px)`,
          backgroundSize: "34px 34px",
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
        }}
      />
    </AbsoluteFill>
  );
};
