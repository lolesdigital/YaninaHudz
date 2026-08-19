import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { colors } from "../theme";

type DashedRingProps = {
  top: number;
  left: number;
  width: number;
  height: number;
  delay?: number;
  drawDuration?: number;
};

/**
 * A dotted ellipse that "traces itself on" via a conic-gradient mask sweep
 * over `drawDuration` frames (starting at `delay`), then spins continuously
 * (1 turn / 8s @ 30fps = 240 frames) for the rest of the scene, as if a hand
 * had just circled the photo.
 */
export const DashedRing: React.FC<DashedRingProps> = ({
  top,
  left,
  width,
  height,
  delay = 0,
  drawDuration = 28,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delay);

  const pad = 28;
  const rx = width / 2 + pad;
  const ry = height / 2 + pad;

  const drawProgress = interpolate(local, [0, drawDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sweepDeg = drawProgress * 360;
  const rotation = (Math.max(0, local - drawDuration) / 240) * 360;

  const conicMask = `conic-gradient(from -90deg, black ${sweepDeg}deg, transparent ${sweepDeg}deg)`;

  return (
    <svg
      width={rx * 2}
      height={ry * 2}
      style={{
        position: "absolute",
        top: top - pad,
        left: left - pad,
        transform: `rotate(${rotation}deg)`,
        transformOrigin: "center",
        overflow: "visible",
        WebkitMaskImage: conicMask,
        maskImage: conicMask,
      }}
    >
      <ellipse
        cx={rx}
        cy={ry}
        rx={rx - 2}
        ry={ry - 2}
        fill="none"
        stroke={colors.accent}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray="9 12"
      />
    </svg>
  );
};
