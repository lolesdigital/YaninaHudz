import React from "react";
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { Background } from "../Background";
import { IconBadge } from "../IconBadge";
import { WordReveal } from "../WordReveal";
import { StethoscopeIcon } from "../icons";
import { colors, fontFamilyHeading, fontFamilyBody } from "../theme";

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineWidth = spring({ frame: frame - 60, fps, config: { damping: 20 } });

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
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <IconBadge delay={0} size={110}>
            <StethoscopeIcon size={56} />
          </IconBadge>

          <div style={{ fontFamily: fontFamilyHeading, fontWeight: 900, fontSize: 50, color: colors.primaryDark, lineHeight: 1.2 }}>
            <WordReveal
              text="Ante un diagnóstico de diabetes,"
              delay={10}
              fontSize={50}
              fontWeight={900}
              color={colors.primaryDark}
              highlight={["diabetes,"]}
              staggerFrames={2.2}
            />
          </div>

          <WordReveal
            text="la educación y el seguimiento médico son fundamentales."
            delay={30}
            fontSize={36}
            fontWeight={700}
            color={colors.text}
            staggerFrames={1.8}
            lineHeight={1.4}
          />

          <div
            style={{
              width: Math.max(0, lineWidth) * 160,
              height: 6,
              borderRadius: 6,
              background: colors.coral,
              marginTop: 10,
            }}
          />

          <div
            style={{
              fontFamily: fontFamilyBody,
              fontWeight: 700,
              fontSize: 26,
              color: colors.textSoft,
              opacity: spring({ frame: frame - 75, fps, config: { damping: 20 } }),
            }}
          >
            Consultá siempre a tu equipo de salud
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
