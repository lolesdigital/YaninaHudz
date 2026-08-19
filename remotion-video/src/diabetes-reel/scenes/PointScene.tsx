import React from "react";
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { Background } from "../Background";
import { IconBadge } from "../IconBadge";
import { Panel3D } from "../Panel3D";
import { WordReveal } from "../WordReveal";
import { colors, fontFamilyHeading } from "../theme";

type PointSceneProps = {
  number: number;
  icon: React.ReactNode;
  title: string;
  body: string;
  highlight?: string[];
};

export const PointScene: React.FC<PointSceneProps> = ({
  number,
  icon,
  title,
  body,
  highlight = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpin = spring({ frame, fps, config: { damping: 10, stiffness: 140 } });
  const badgeRotate = (1 - badgeSpin) * 180;

  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: 70,
        }}
      >
        <Panel3D delay={2} style={{ width: 900, padding: "70px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 26, marginBottom: 34 }}>
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 84,
                background: colors.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: fontFamilyHeading,
                fontWeight: 900,
                fontSize: 40,
                color: colors.primary,
                transform: `rotate(${badgeRotate}deg) scale(${badgeSpin})`,
                flexShrink: 0,
              }}
            >
              {number}
            </div>
            <IconBadge delay={6}>{icon}</IconBadge>
          </div>

          <div
            style={{
              fontFamily: fontFamilyHeading,
              fontWeight: 900,
              fontSize: 52,
              color: colors.primaryDark,
              marginBottom: 24,
              lineHeight: 1.15,
            }}
          >
            <WordReveal
              text={title}
              delay={12}
              fontSize={52}
              fontWeight={900}
              color={colors.primaryDark}
              highlight={highlight}
              staggerFrames={2.2}
            />
          </div>

          <WordReveal
            text={body}
            delay={20}
            fontSize={34}
            fontWeight={600}
            color={colors.text}
            highlight={highlight}
            staggerFrames={1.6}
            lineHeight={1.45}
          />
        </Panel3D>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
