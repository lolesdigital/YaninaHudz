import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { colors } from "../theme";

type CheckBadgeProps = {
  delay?: number;
  size?: number;
};

/** Small navy check-circle, spring scale 0->1 with rebound. */
export const CheckBadge: React.FC<CheckBadgeProps> = ({ delay = 0, size = 30 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 8, mass: 0.5, stiffness: 260 },
  });

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size,
        background: colors.accentDark,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 6px 12px rgba(23, 58, 94, 0.35)",
        transform: `scale(${enter})`,
        flexShrink: 0,
      }}
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
        <path
          d="M4 12.5 9.5 18 20 6"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
