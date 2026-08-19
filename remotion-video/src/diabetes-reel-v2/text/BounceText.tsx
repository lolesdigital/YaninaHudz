import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { colors, fontFamilyHeading } from "../theme";

type BounceTextProps = {
  text: string;
  delay?: number;
  fontSize?: number;
  highlight?: string[];
  stagger?: number;
};

const Word: React.FC<{
  word: string;
  delay: number;
  fontSize: number;
  highlighted: boolean;
}> = ({ word, delay, fontSize, highlighted }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delay);

  const enter = spring({
    frame: local,
    fps,
    config: { damping: 12, mass: 0.7, stiffness: 200 },
  });

  const translateY = (1 - enter) * 15;
  const opacity = Math.min(1, enter * 1.3);

  // A single extra heartbeat pulse (1 -> 1.08 -> 1) right after the word settles,
  // only for the highlighted word/phrase.
  const pulse = highlighted
    ? spring({
        frame: Math.max(0, frame - delay - 16),
        fps,
        config: { damping: 6, mass: 0.4, stiffness: 260 },
      })
    : 0;
  const pulseScale = 1 + Math.sin(Math.min(pulse, 1) * Math.PI) * 0.08;

  return (
    <span
      style={{
        display: "inline-block",
        color: highlighted ? colors.accentDark : colors.text,
        transform: `translateY(${translateY}px) scale(${pulseScale})`,
        opacity,
        marginRight: "0.28em",
      }}
    >
      {word}
    </span>
  );
};

/**
 * Word-by-word entrance: each word gets its own spring, staggered a few
 * frames apart (opacity 0->1, translateY 15px->0). The highlighted
 * word/phrase gets one extra "heartbeat" pulse once it has settled.
 */
export const BounceText: React.FC<BounceTextProps> = ({
  text,
  delay = 0,
  fontSize = 62,
  highlight = [],
  stagger = 3.5,
}) => {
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
      }}
    >
      {words.map((word, i) => {
        const isHighlighted = highlight.some((h) =>
          word.toLowerCase().includes(h.toLowerCase())
        );
        return (
          <Word
            key={i}
            word={word}
            delay={delay + i * stagger}
            fontSize={fontSize}
            highlighted={isHighlighted}
          />
        );
      })}
    </div>
  );
};
