import { z } from "zod";

// A text or icon element: only offset (x, y) from its default layout position,
// plus a scale multiplier. Defaults are all 0 / 0 / 1 (no change).
export const elementSchema = z.object({
  x: z.number(),
  y: z.number(),
  scale: z.number().min(0.2).max(3),
});

export const defaultElement = { x: 0, y: 0, scale: 1 };

// A Higgsfield cutout illustration slot: same as elementSchema, plus an
// optional image path (relative to /public) to swap the placeholder for
// the real generated cutout once it exists.
export const illustrationSchema = elementSchema.extend({
  imageSrc: z.string(),
});

export const defaultIllustration = { ...defaultElement, imageSrc: "" };

export const diabetesReelV2Schema = z.object({
  scene1: z.object({
    illustration: illustrationSchema,
    text: elementSchema,
  }),
  scene2: z.object({
    illustration: illustrationSchema,
    text: elementSchema,
  }),
  scene3: z.object({
    illustration: illustrationSchema,
    icon1: elementSchema,
    icon2: elementSchema,
    icon3: elementSchema,
    icon4: elementSchema,
    text: elementSchema,
  }),
  scene4: z.object({
    fruit: illustrationSchema,
    veggie: illustrationSchema,
    water: illustrationSchema,
    text: elementSchema,
  }),
  scene5: z.object({
    illustration: illustrationSchema,
    text: elementSchema,
  }),
  footerLogoSrc: z.string(),
});

export type DiabetesReelV2Props = z.infer<typeof diabetesReelV2Schema>;

export const diabetesReelV2DefaultProps: DiabetesReelV2Props = {
  scene1: {
    illustration: { ...defaultIllustration },
    text: { ...defaultElement },
  },
  scene2: {
    illustration: { ...defaultIllustration },
    text: { ...defaultElement },
  },
  scene3: {
    illustration: { ...defaultIllustration },
    icon1: { ...defaultElement },
    icon2: { ...defaultElement },
    icon3: { ...defaultElement },
    icon4: { ...defaultElement },
    text: { ...defaultElement },
  },
  scene4: {
    fruit: { ...defaultIllustration },
    veggie: { ...defaultIllustration },
    water: { ...defaultIllustration },
    text: { ...defaultElement },
  },
  scene5: {
    illustration: { ...defaultIllustration },
    text: { ...defaultElement },
  },
  footerLogoSrc: "",
};
