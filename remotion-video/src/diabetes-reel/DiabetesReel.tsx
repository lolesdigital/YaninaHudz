import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";

import { HookScene } from "./scenes/HookScene";
import { PointScene } from "./scenes/PointScene";
import { ClosingScene } from "./scenes/ClosingScene";
import { CalmIcon, ClockMealIcon, AppleIcon } from "./icons";

loadNunito();
loadPoppins();

export const HOOK_DURATION = 60;
export const POINT_1_DURATION = 180;
export const POINT_2_DURATION = 300;
export const POINT_3_DURATION = 300;
export const CLOSING_DURATION = 150;
export const TRANSITION_DURATION = 14;

const scenes = [HOOK_DURATION, POINT_1_DURATION, POINT_2_DURATION, POINT_3_DURATION, CLOSING_DURATION];
export const TOTAL_DURATION =
  scenes.reduce((a, b) => a + b, 0) - TRANSITION_DURATION * (scenes.length - 1);

export const DiabetesReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#EAF4FB" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={HOOK_DURATION}>
          <HookScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        <TransitionSeries.Sequence durationInFrames={POINT_1_DURATION}>
          <PointScene
            number={1}
            icon={<CalmIcon size={44} />}
            title="Mantené la calma"
            body="Es importante conocer sobre la enfermedad y seguimiento médico adecuado."
            highlight={["calma"]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        <TransitionSeries.Sequence durationInFrames={POINT_2_DURATION}>
          <PointScene
            number={2}
            icon={<ClockMealIcon size={44} />}
            title="Ordená tus horarios de comida"
            body="Intentá respetar las 4 comidas principales y, si es necesario, y tu profesional de la salud lo indica, incorporá colaciones."
            highlight={["horarios"]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        <TransitionSeries.Sequence durationInFrames={POINT_3_DURATION}>
          <PointScene
            number={3}
            icon={<AppleIcon size={44} />}
            title="Sumá hábitos saludables"
            body="Elegí frutas, verduras y agua como base de tu alimentación diaria. Recordá que no hay alimentos prohibidos, la clave está en la cantidad."
            highlight={["saludables"]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        <TransitionSeries.Sequence durationInFrames={CLOSING_DURATION}>
          <ClosingScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
