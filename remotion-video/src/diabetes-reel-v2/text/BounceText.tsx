import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { colors, fontFamilyHeading } from "../theme";

type BounceTextProps = {
  text: string;
  delay?: number;
  fontSize?: number;
  highlight?: string[];
};

/**
 * Whole block bounces in at once with a spring — an "alert" feeling
 * without being aggressive (no color-flash, no shake, just a soft rebound).
 */
export const BounceText: React.FC<BounceTextProps> = ({
  text,
  delay = 0,
  fontSize = 62,
  highlight = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 10, mass: 0.8, stiffness: 160 },
  });

  const scale = 0.6 + enter * 0.4;
  const opacity = Math.min(1, enter * 1.3);

  const words = text.split(" ");

  return (
    <div
      style={{
        fontFamily: fontFamilyHeading,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.2,
        color: colors.text,
        textAlign: "center",
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {words.map((word, i) => {
        const isHighlighted = highlight.some((h) =>
          word.toLowerCase().includes(h.toLowerCase())
        );
        return (
          <span key={i} style={{ color: isHighlighted ? colors.accent : colors.text }}>
            {word}{" "}
          </span>
        );
      })}
    </div>
  );
};
