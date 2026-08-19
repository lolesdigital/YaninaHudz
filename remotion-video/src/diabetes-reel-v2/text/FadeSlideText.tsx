import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { colors, fontFamilyBody } from "../theme";

type FadeSlideTextProps = {
  text: string;
  delay?: number;
  fontSize?: number;
  fontWeight?: number;
  highlight?: string[];
  slideDistance?: number;
  durationInFrames?: number;
};

/**
 * Whole paragraph fades + slides up via `interpolate`. Optional substrings
 * (case-sensitive, matched as given) render in the accent color.
 */
export const FadeSlideText: React.FC<FadeSlideTextProps> = ({
  text,
  delay = 0,
  fontSize = 34,
  fontWeight = 600,
  highlight = [],
  slideDistance = 32,
  durationInFrames = 24,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delay);

  const progress = interpolate(local, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = (1 - progress) * slideDistance;
  const opacity = progress;

  const segments: { text: string; highlighted: boolean }[] = [];
  if (highlight.length === 0) {
    segments.push({ text, highlighted: false });
  } else {
    let remaining = text;
    while (remaining.length > 0) {
      let earliestIndex = -1;
      let earliestMatch = "";
      for (const h of highlight) {
        const idx = remaining.indexOf(h);
        if (idx !== -1 && (earliestIndex === -1 || idx < earliestIndex)) {
          earliestIndex = idx;
          earliestMatch = h;
        }
      }
      if (earliestIndex === -1) {
        segments.push({ text: remaining, highlighted: false });
        break;
      }
      if (earliestIndex > 0) {
        segments.push({ text: remaining.slice(0, earliestIndex), highlighted: false });
      }
      segments.push({ text: earliestMatch, highlighted: true });
      remaining = remaining.slice(earliestIndex + earliestMatch.length);
    }
  }

  return (
    <div
      style={{
        fontFamily: fontFamilyBody,
        fontWeight,
        fontSize,
        lineHeight: 1.45,
        color: colors.text,
        textAlign: "center",
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      {segments.map((seg, i) => (
        <span key={i} style={{ color: seg.highlighted ? colors.accent : colors.text }}>
          {seg.text}
        </span>
      ))}
    </div>
  );
};
