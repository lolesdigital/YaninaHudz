import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { Background } from "../layers/Background";
import { Illustration } from "../layers/Illustration";
import { FadeSlideText } from "../text/FadeSlideText";
import { BreakfastIcon, LunchIcon, SnackIcon, DinnerIcon } from "../icons";
import { colors, fontFamilyBody } from "../theme";
import { illustrationSchema, elementSchema } from "../schema";
import { z } from "zod";

type Props = {
  illustration: z.infer<typeof illustrationSchema>;
  icon1: z.infer<typeof elementSchema>;
  icon2: z.infer<typeof elementSchema>;
  icon3: z.infer<typeof elementSchema>;
  icon4: z.infer<typeof elementSchema>;
  text: z.infer<typeof elementSchema>;
};

const MEALS = [
  { Icon: BreakfastIcon, label: "Desayuno" },
  { Icon: LunchIcon, label: "Almuerzo" },
  { Icon: SnackIcon, label: "Merienda" },
  { Icon: DinnerIcon, label: "Cena" },
];

const CENTERS = [225, 435, 645, 855];

const MealBadge: React.FC<{
  index: number;
  el: z.infer<typeof elementSchema>;
}> = ({ index, el }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { Icon, label } = MEALS[index];

  const pop = spring({
    frame: Math.max(0, frame - (18 + index * 6)),
    fps,
    config: { damping: 10, stiffness: 190 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 760 + el.y,
        left: CENTERS[index] - 65 + el.x,
        width: 130,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        transform: `scale(${el.scale * Math.max(pop, 0.001)})`,
        transformOrigin: "top center",
      }}
    >
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: 100,
          background: colors.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 16px 26px ${colors.accent}44`,
        }}
      >
        <Icon size={40} color="#fff" />
      </div>
      <div
        style={{
          fontFamily: fontFamilyBody,
          fontWeight: 700,
          fontSize: 20,
          color: colors.textSoft,
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const Scene3Schedule: React.FC<Props> = ({
  illustration,
  icon1,
  icon2,
  icon3,
  icon4,
  text,
}) => {
  return (
    <AbsoluteFill>
      <Background />

      <Illustration
        {...illustration}
        top={260}
        left={330}
        width={420}
        height={420}
        caption="Higgsfield: plato de comida saludable visto desde arriba, dividido en porciones, recortado sin fondo"
        delay={0}
        from="bottom"
      />

      <MealBadge index={0} el={icon1} />
      <MealBadge index={1} el={icon2} />
      <MealBadge index={2} el={icon3} />
      <MealBadge index={3} el={icon4} />

      <div
        style={{
          position: "absolute",
          top: 940 + text.y,
          left: 110 + text.x,
          width: 860,
          transform: `scale(${text.scale})`,
          transformOrigin: "top center",
        }}
      >
        <FadeSlideText
          text="Ordená tus horarios de comida. Intentá respetar las 4 comidas principales y, si es necesario, y tu profesional de la salud lo indica, incorporá colaciones."
          delay={44}
          fontSize={32}
        />
      </div>
    </AbsoluteFill>
  );
};
