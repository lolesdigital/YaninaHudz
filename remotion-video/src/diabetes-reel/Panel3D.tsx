import React from "react";
import { useCurrentFrame, spring, useVideoConfig } from "remotion";
import { colors } from "./theme";

type Panel3DProps = {
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
};

export const Panel3D: React.FC<Panel3DProps> = ({ children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delay);

  const enter = spring({
    frame: local,
    fps,
    config: { damping: 14, mass: 0.7, stiffness: 120 },
  });

  const scale = 0.7 + enter * 0.3;
  const rotateX = (1 - enter) * 28;
  const rotateY = (1 - enter) * -18;
  const translateY = (1 - enter) * 60;
  const opacity = Math.min(1, enter * 1.4);

  return (
    <div
      style={{
        perspective: 1200,
      }}
    >
      <div
        style={{
          background: colors.panel,
          borderRadius: 36,
          boxShadow: "0 30px 60px rgba(44, 110, 158, 0.22)",
          transform: `translateY(${translateY}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          opacity,
          transformStyle: "preserve-3d",
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};
