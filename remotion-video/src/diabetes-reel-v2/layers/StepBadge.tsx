import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { colors, fontFamilyHeading } from "../theme";

type StepBadgeProps = {
  step: number;
  total?: number;
};

export const StepBadge: React.FC<StepBadgeProps> = ({ step, total = 5 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
    durationInFrames: 15,
  });

  const scale = enter;
  const rotate = -8 * (1 - enter);

  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 70,
        padding: "14px 24px",
        borderRadius: 999,
        background: colors.panel,
        boxShadow: "0 14px 26px rgba(23, 58, 94, 0.16)",
        border: `2px solid ${colors.accent}`,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        transformOrigin: "left center",
      }}
    >
      <span
        style={{
          fontFamily: fontFamilyHeading,
          fontWeight: 800,
          fontSize: 26,
          color: colors.text,
        }}
      >
        {step}/{total}
      </span>
    </div>
  );
};
