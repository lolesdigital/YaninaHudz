import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { colors, fontFamilyBody } from "../theme";

type TypewriterTextProps = {
  text: string;
  delay?: number;
  fontSize?: number;
  charsPerSecond?: number;
  fps?: number;
};

/**
 * Letter-by-letter reveal driven by `interpolate`, timed to roughly match
 * a calm narration pace. A soft blinking caret follows the last letter.
 */
export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  delay = 0,
  fontSize = 40,
  charsPerSecond = 16,
  fps = 30,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delay);

  const visibleChars = Math.floor(
    interpolate(local, [0, (text.length / charsPerSecond) * fps], [0, text.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const shown = text.slice(0, visibleChars);
  const caretOn = Math.floor(frame / 10) % 2 === 0;
  const finished = visibleChars >= text.length;

  return (
    <div
      style={{
        fontFamily: fontFamilyBody,
        fontWeight: 700,
        fontSize,
        lineHeight: 1.4,
        color: colors.text,
        textAlign: "center",
      }}
    >
      {shown}
      {!finished && caretOn ? <span style={{ color: colors.accent }}>|</span> : null}
    </div>
  );
};
