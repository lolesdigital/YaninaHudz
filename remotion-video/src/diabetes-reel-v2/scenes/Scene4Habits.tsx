import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../layers/Background";
import { Illustration } from "../layers/Illustration";
import { StepBadge } from "../layers/StepBadge";
import { Footer } from "../layers/Footer";
import { CheckBadge } from "../layers/CheckBadge";
import { FadeSlideText } from "../text/FadeSlideText";
import { AppleIcon, LeafIcon, DropIcon } from "../icons";
import { illustrationSchema, elementSchema } from "../schema";
import { z } from "zod";

type Props = {
  fruit: z.infer<typeof illustrationSchema>;
  veggie: z.infer<typeof illustrationSchema>;
  water: z.infer<typeof illustrationSchema>;
  text: z.infer<typeof elementSchema>;
  footerLogoSrc?: string;
};

export const Scene4Habits: React.FC<Props> = ({ fruit, veggie, water, text, footerLogoSrc = "" }) => {
  return (
    <AbsoluteFill>
      <Background />
      <StepBadge step={4} />

      <Illustration
        {...fruit}
        top={300}
        left={90}
        width={300}
        height={300}
        caption="Higgsfield: fruta ilustrada, recortada sin fondo"
        icon={<AppleIcon size={40} />}
        ringDelay={0}
      />
      <div style={{ position: "absolute", top: 300 + fruit.y + 264, left: 90 + fruit.x + 240 }}>
        <CheckBadge delay={22} size={34} />
      </div>

      <Illustration
        {...veggie}
        top={300}
        left={390}
        width={300}
        height={300}
        caption="Higgsfield: verdura ilustrada, recortada sin fondo"
        icon={<LeafIcon size={40} />}
        ringDelay={8}
      />
      <div style={{ position: "absolute", top: 300 + veggie.y + 264, left: 390 + veggie.x + 240 }}>
        <CheckBadge delay={30} size={34} />
      </div>

      <Illustration
        {...water}
        top={300}
        left={690}
        width={300}
        height={300}
        caption="Higgsfield: vaso de agua ilustrado, recortado sin fondo"
        icon={<DropIcon size={40} />}
        ringDelay={16}
      />
      <div style={{ position: "absolute", top: 300 + water.y + 264, left: 690 + water.x + 240 }}>
        <CheckBadge delay={38} size={34} />
      </div>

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
          delay={50}
          fontSize={32}
          highlight={["no hay alimentos prohibidos"]}
        />
      </div>

      <Footer logoSrc={footerLogoSrc} />
    </AbsoluteFill>
  );
};
