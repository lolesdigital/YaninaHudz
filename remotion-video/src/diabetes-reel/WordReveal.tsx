import React from "react";
import { useCurrentFrame, spring, useVideoConfig } from "remotion";
import { colors, fontFamilyBody } from "./theme";

type WordRevealProps = {
  text: string;
  delay?: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number;
  staggerFrames?: number;
  highlight?: string[];
  highlightColor?: string;
  lineHeight?: number;
};

export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  delay = 0,
  fontSize = 44,
  color = colors.text,
  fontWeight = 700,
  staggerFrames = 2.4,
  highlight = [],
  highlightColor = colors.coral,
  lineHeight = 1.25,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        fontFamily: fontFamilyBody,
        fontWeight,
        fontSize,
        lineHeight,
        color,
      }}
    >
      {words.map((word, i) => {
        const local = Math.max(0, frame - delay - i * staggerFrames);
        const enter = spring({
          frame: local,
          fps,
          config: { damping: 16, mass: 0.5, stiffness: 170 },
        });
        const translateY = (1 - enter) * 26;
        const opacity = Math.min(1, enter * 1.3);
        const isHighlighted = highlight.some((h) =>
          word.toLowerCase().includes(h.toLowerCase())
        );

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              marginRight: "0.28em",
              transform: `translateY(${translateY}px)`,
              opacity,
              color: isHighlighted ? highlightColor : color,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
