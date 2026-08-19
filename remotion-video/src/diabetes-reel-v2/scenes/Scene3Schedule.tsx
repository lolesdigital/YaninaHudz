import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { Background } from "../layers/Background";
import { Illustration } from "../layers/Illustration";
import { StepBadge } from "../layers/StepBadge";
import { Footer } from "../layers/Footer";
import { CheckBadge } from "../layers/CheckBadge";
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
  footerLogoSrc?: string;
};

const MEALS = [
  { Icon: BreakfastIcon, label: "Desayuno" },
  { Icon: LunchIcon, label: "Almuerzo" },
  { Icon: SnackIcon, label: "Merienda" },
  { Icon: DinnerIcon, label: "Cena" },
];

const CENTERS = [225, 435, 645, 855];
const ICON_STAGGER = 5;
const ICONS_START = 18;

const MealBadge: React.FC<{
  index: number;
  el: z.infer<typeof elementSchema>;
}> = ({ index, el }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { Icon, label } = MEALS[index];
  const delay = ICONS_START + index * ICON_STAGGER;

  const pop = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 11, stiffness: 190 },
  });
  const rotate = -15 * (1 - pop);

  // Individual idle bounce once settled, ~3px, distinct phase per icon.
  const settled = Math.max(0, frame - delay - 20);
  const idleBounce =
    settled > 0 ? Math.sin(settled / 12 + index * 1.4) * 3 : 0;

  return (
    <div
      style={{
        position: "absolute",
        top: 760 + el.y + idleBounce,
        left: CENTERS[index] - 65 + el.x,
        width: 130,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        transform: `scale(${el.scale * Math.max(pop, 0.001)}) rotate(${rotate}deg)`,
        transformOrigin: "top center",
      }}
    >
      <div style={{ position: "relative" }}>
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: 100,
            background: colors.accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 16px 26px ${colors.accent}55`,
          }}
        >
          <Icon size={40} color="#fff" />
        </div>
        <div style={{ position: "absolute", bottom: -4, right: -4 }}>
          <CheckBadge delay={delay + 17} size={30} />
        </div>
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
  footerLogoSrc = "",
}) => {
  return (
    <AbsoluteFill>
      <Background />
      <StepBadge step={3} />

      <Illustration
        {...illustration}
        top={260}
        left={330}
        width={420}
        height={420}
        caption="Higgsfield: plato de comida saludable visto desde arriba, dividido en porciones, recortado sin fondo"
        ringDelay={0}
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

      <Footer logoSrc={footerLogoSrc} />
    </AbsoluteFill>
  );
};
