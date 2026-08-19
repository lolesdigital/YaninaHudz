import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Background } from "../Background";
import { IconBadge } from "../IconBadge";
import { WordReveal } from "../WordReveal";
import { AlertIcon } from "../icons";
import { colors, fontFamilyHeading } from "../theme";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();

  const ring = 1 + Math.sin(frame / 4) * 0.03;

  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: 90,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 34,
            transform: `scale(${ring})`,
          }}
        >
          <IconBadge bg={colors.coral} size={120} delay={0}>
            <AlertIcon size={62} color="#fff" />
          </IconBadge>

          <div
            style={{
              fontFamily: fontFamilyHeading,
              fontWeight: 900,
              fontSize: 64,
              lineHeight: 1.12,
              color: colors.text,
            }}
          >
            <WordReveal
              text="Te acaban de diagnosticar diabetes."
              delay={8}
              fontSize={64}
              fontWeight={900}
              highlight={["diagnosticar", "diabetes."]}
              staggerFrames={2.2}
            />
          </div>

          <WordReveal
            text="Mirá esto ANTES de googlear todo."
            delay={26}
            fontSize={38}
            fontWeight={700}
            color={colors.primaryDark}
            highlight={["ANTES"]}
            staggerFrames={2.2}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
