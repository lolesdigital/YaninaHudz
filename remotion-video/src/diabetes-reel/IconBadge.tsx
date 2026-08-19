import React from "react";
import { useCurrentFrame, spring, useVideoConfig } from "remotion";
import { colors } from "./theme";

type IconBadgeProps = {
  children: React.ReactNode;
  delay?: number;
  bg?: string;
  size?: number;
};

export const IconBadge: React.FC<IconBadgeProps> = ({
  children,
  delay = 0,
  bg = colors.primary,
  size = 92,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delay);

  const pop = spring({
    frame: local,
    fps,
    config: { damping: 9, mass: 0.6, stiffness: 200 },
  });

  const scale = pop;
  const rotate = (1 - pop) * -60;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.32,
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 18px 30px ${bg}55`,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        flexShrink: 0,
      }}
    >
      {children}
    </div>
  );
};
