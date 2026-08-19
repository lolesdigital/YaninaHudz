import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { colors, fontFamilyBody } from "../theme";
import { ImageIcon } from "../icons";
import { DashedRing } from "./DashedRing";

type IllustrationProps = {
  x: number;
  y: number;
  scale: number;
  imageSrc: string;
  caption: string;
  icon?: React.ReactNode;
  width?: number;
  height?: number;
  /** Frame the surrounding ring starts drawing; the photo enters 5f later. */
  ringDelay?: number;
  top: number;
  left: number;
  ring?: boolean;
};

/**
 * MIDDLE layer slot for a Higgsfield cutout illustration, wrapped by the
 * dashed brand ring. Entrance: spring translateY 40->0 + scale .85->1,
 * starting 5 frames after the ring begins drawing. While held: a very
 * slow Ken Burns scale 1 -> 1.04. Exit (last 10 frames of the scene):
 * fade out + scale to 1.1.
 */
export const Illustration: React.FC<IllustrationProps> = ({
  x,
  y,
  scale,
  imageSrc,
  caption,
  icon,
  width = 560,
  height = 560,
  ringDelay = 0,
  top,
  left,
  ring = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enterDelay = ringDelay + 5;

  const enter = spring({
    frame: Math.max(0, frame - enterDelay),
    fps,
    config: { damping: 15, mass: 0.7, stiffness: 120 },
  });

  const entranceTranslateY = (1 - enter) * 40;
  const entranceScale = 0.85 + enter * 0.15;
  const kenBurns = interpolate(frame, [0, durationInFrames], [1, 1.04]);

  const exitStart = durationInFrames - 10;
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = 1 - exitProgress;
  const exitScaleBoost = 1 + exitProgress * 0.1;

  const opacity = Math.min(1, enter * 1.3) * exitOpacity;

  return (
    <>
      {ring ? (
        <DashedRing top={top + y} left={left + x} width={width} height={height} delay={ringDelay} />
      ) : null}
      <div
        style={{
          position: "absolute",
          top: top + y,
          left: left + x,
          width,
          height,
          transform: `translateY(${entranceTranslateY}px) scale(${
            scale * entranceScale * kenBurns * exitScaleBoost
          })`,
          transformOrigin: "center",
          opacity,
        }}
      >
        {imageSrc ? (
          <Img
            src={staticFile(imageSrc)}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 40,
              border: `2.5px dashed ${colors.accent}77`,
              background: colors.panel + "AA",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              padding: 30,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 84,
                background: colors.accentSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {icon ?? <ImageIcon size={38} color={colors.accent} />}
            </div>
            <div
              style={{
                fontFamily: fontFamilyBody,
                fontWeight: 600,
                fontSize: 20,
                color: colors.textSoft,
                lineHeight: 1.35,
              }}
            >
              {caption}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
