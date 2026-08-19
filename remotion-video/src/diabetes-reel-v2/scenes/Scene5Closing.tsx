import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../layers/Background";
import { Illustration } from "../layers/Illustration";
import { StepBadge } from "../layers/StepBadge";
import { Footer } from "../layers/Footer";
import { FadeSlideText } from "../text/FadeSlideText";
import { HeartCheckIcon } from "../icons";
import { illustrationSchema, elementSchema } from "../schema";
import { z } from "zod";

type Props = {
  illustration: z.infer<typeof illustrationSchema>;
  text: z.infer<typeof elementSchema>;
  footerLogoSrc?: string;
};

export const Scene5Closing: React.FC<Props> = ({ illustration, text, footerLogoSrc = "" }) => {
  return (
    <AbsoluteFill>
      <Background />
      <StepBadge step={5} />

      <Illustration
        {...illustration}
        top={220}
        left={260}
        width={560}
        height={520}
        caption="Higgsfield: persona sonriendo con calma junto a un profesional de la salud en consulta médica, estilo ilustrado suave / halftone cálido, recortada sin fondo"
        icon={<HeartCheckIcon size={42} />}
        ringDelay={0}
      />

      <div
        style={{
          position: "absolute",
          top: 810 + text.y,
          left: 110 + text.x,
          width: 860,
          transform: `scale(${text.scale})`,
          transformOrigin: "top center",
        }}
      >
        <FadeSlideText
          text="Ante un diagnóstico de diabetes, la educación y el seguimiento médico son fundamentales."
          delay={10}
          fontSize={36}
          fontWeight={700}
          highlight={["educación y el seguimiento médico"]}
          durationInFrames={44}
          slideDistance={18}
        />
      </div>

      <Footer logoSrc={footerLogoSrc} delay={70} />
    </AbsoluteFill>
  );
};
