import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../layers/Background";
import { Illustration } from "../layers/Illustration";
import { StepBadge } from "../layers/StepBadge";
import { Footer } from "../layers/Footer";
import { TypewriterText } from "../text/TypewriterText";
import { PersonIcon } from "../icons";
import { colors } from "../theme";
import { illustrationSchema, elementSchema } from "../schema";
import { z } from "zod";

type Props = {
  illustration: z.infer<typeof illustrationSchema>;
  text: z.infer<typeof elementSchema>;
  footerLogoSrc?: string;
};

export const Scene2Calm: React.FC<Props> = ({ illustration, text, footerLogoSrc = "" }) => {
  return (
    <AbsoluteFill>
      <Background />
      <StepBadge step={2} />

      <Illustration
        {...illustration}
        top={260}
        left={280}
        width={520}
        height={520}
        caption="Higgsfield: persona respirando tranquila, mano en el pecho, gesto de calma, estilo ilustrado cálido, recortada sin fondo"
        icon={<PersonIcon size={42} color={colors.accent} />}
        ringDelay={0}
      />

      <div
        style={{
          position: "absolute",
          top: 840 + text.y,
          left: 110 + text.x,
          width: 860,
          transform: `scale(${text.scale})`,
          transformOrigin: "top center",
        }}
      >
        <TypewriterText
          text="Mantené la calma. Es importante conocer sobre la enfermedad y seguimiento médico adecuado."
          delay={20}
          fontSize={38}
          charsPerSecond={17}
        />
      </div>

      <Footer logoSrc={footerLogoSrc} />
    </AbsoluteFill>
  );
};
