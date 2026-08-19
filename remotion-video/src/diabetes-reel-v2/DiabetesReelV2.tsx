import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadQuicksand } from "@remotion/google-fonts/Quicksand";

import { brandTransition } from "./transitions/brandTransition";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Calm } from "./scenes/Scene2Calm";
import { Scene3Schedule } from "./scenes/Scene3Schedule";
import { Scene4Habits } from "./scenes/Scene4Habits";
import { Scene5Closing } from "./scenes/Scene5Closing";
import { colors } from "./theme";
import { DiabetesReelV2Props } from "./schema";

loadBaloo();
loadQuicksand();

export const SCENE_1_DURATION = 60; // 2s hook
export const SCENE_2_DURATION = 180; // 6s
export const SCENE_3_DURATION = 300; // 10s
export const SCENE_4_DURATION = 300; // 10s
export const SCENE_5_DURATION = 180; // 5s + 1s silence tail
export const TRANSITION_DURATION = 9; // ~8-10 frame overlap, gentle push+slide

const sceneDurations = [
  SCENE_1_DURATION,
  SCENE_2_DURATION,
  SCENE_3_DURATION,
  SCENE_4_DURATION,
  SCENE_5_DURATION,
];

export const TOTAL_DURATION =
  sceneDurations.reduce((a, b) => a + b, 0) -
  TRANSITION_DURATION * (sceneDurations.length - 1);

export const DiabetesReelV2: React.FC<DiabetesReelV2Props> = (props) => {
  const logo = props.footerLogoSrc;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_1_DURATION}>
          <Scene1Hook {...props.scene1} footerLogoSrc={logo} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={brandTransition()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_2_DURATION}>
          <Scene2Calm {...props.scene2} footerLogoSrc={logo} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={brandTransition()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_3_DURATION}>
          <Scene3Schedule {...props.scene3} footerLogoSrc={logo} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={brandTransition()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_4_DURATION}>
          <Scene4Habits {...props.scene4} footerLogoSrc={logo} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={brandTransition()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_5_DURATION}>
          <Scene5Closing {...props.scene5} footerLogoSrc={logo} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
