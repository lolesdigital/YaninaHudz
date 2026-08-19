import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Outgoing scene: fades out while scaling up slightly to 1.05 (a soft push-back).
 * Incoming scene: slides up 20px while fading in.
 * Overlap is controlled by the transition's `linearTiming` duration (8-10 frames).
 */
const BrandTransitionPresentation: React.FC<{
  children: React.ReactNode;
  presentationDirection: "entering" | "exiting";
  presentationProgress: number;
}> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";

  const style: React.CSSProperties = isEntering
    ? {
        opacity: presentationProgress,
        transform: `translateY(${(1 - presentationProgress) * 20}px)`,
      }
    : {
        opacity: 1 - presentationProgress,
        transform: `scale(${1 + presentationProgress * 0.05})`,
      };

  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

export const brandTransition = () => {
  return {
    component: BrandTransitionPresentation,
    props: {},
  };
};
