import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../layers/Background";
import { Illustration } from "../layers/Illustration";
import { FadeSlideText } from "../text/FadeSlideText";
import { AppleIcon, LeafIcon, DropIcon } from "../icons";
import { illustrationSchema, elementSchema } from "../schema";
import { z } from "zod";

type Props = {
  fruit: z.infer<typeof illustrationSchema>;
  veggie: z.infer<typeof illustrationSchema>;
  water: z.infer<typeof illustrationSchema>;
  text: z.infer<typeof elementSchema>;
};

export const Scene4Habits: React.FC<Props> = ({ fruit, veggie, water, text }) => {
  return (
    <AbsoluteFill>
      <Background />

      <Illustration
        {...fruit}
        top={300}
        left={90}
        width={300}
        height={300}
        caption="Higgsfield: fruta ilustrada, recortada sin fondo"
        icon={<AppleIcon size={40} />}
        delay={0}
        from="bottom"
      />

      <Illustration
        {...veggie}
        top={300}
        left={390}
        width={300}
        height={300}
        caption="Higgsfield: verdura ilustrada, recortada sin fondo"
        icon={<LeafIcon size={40} />}
        delay={10}
        from="bottom"
      />

      <Illustration
        {...water}
        top={300}
        left={690}
        width={300}
        height={300}
        caption="Higgsfield: vaso de agua ilustrado, recortado sin fondo"
        icon={<DropIcon size={40} />}
        delay={20}
        from="bottom"
      />

      <div
        style={{
          position: "absolute",
          top: 700 + text.y,
          left: 110 + text.x,
          width: 860,
          transform: `scale(${text.scale})`,
          transformOrigin: "top center",
        }}
      >
        <FadeSlideText
          text="Sumá hábitos saludables. Elegí frutas, verduras y agua como base de tu alimentación diaria. Recordá que no hay alimentos prohibidos, la clave está en la cantidad."
          delay={40}
          fontSize={32}
          highlight={["no hay alimentos prohibidos"]}
        />
      </div>
    </AbsoluteFill>
  );
};
