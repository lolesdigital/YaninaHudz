import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../layers/Background";
import { Illustration } from "../layers/Illustration";
import { BounceText } from "../text/BounceText";
import { PersonIcon } from "../icons";
import { colors } from "../theme";
import { illustrationSchema, elementSchema } from "../schema";
import { z } from "zod";

type Props = {
  illustration: z.infer<typeof illustrationSchema>;
  text: z.infer<typeof elementSchema>;
};

export const Scene1Hook: React.FC<Props> = ({ illustration, text }) => {
  return (
    <AbsoluteFill>
      <Background />

      <Illustration
        {...illustration}
        top={200}
        left={280}
        width={520}
        height={520}
        caption="Higgsfield: persona mirando el celular con expresión de preocupación/duda, estilo ilustrado cálido, recortada sin fondo"
        icon={<PersonIcon size={42} color={colors.accent} />}
        delay={0}
        from="none"
      />

      <div
        style={{
          position: "absolute",
          top: 780 + text.y,
          left: 90 + text.x,
          width: 900,
          transform: `scale(${text.scale})`,
          transformOrigin: "top center",
        }}
      >
        <BounceText
          text="Te acaban de diagnosticar diabetes. Mirá esto ANTES de googlear todo."
          delay={6}
          fontSize={58}
          highlight={["ANTES"]}
        />
      </div>
    </AbsoluteFill>
  );
};
