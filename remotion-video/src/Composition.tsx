import { CalculateMetadataFunction, Composition } from "remotion";
import { DiabetesReel, TOTAL_DURATION } from "./diabetes-reel/DiabetesReel";
import { DiabetesReelV2, TOTAL_DURATION as V2_TOTAL_DURATION } from "./diabetes-reel-v2/DiabetesReelV2";
import { diabetesReelV2Schema, diabetesReelV2DefaultProps } from "./diabetes-reel-v2/schema";

type Props = {};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={60}
      fps={30}
      width={1280}
      height={720}
      calculateMetadata={calculateMetadata}
    />
  );
};

export const MyComponent: React.FC<Props> = () => {
  return null;
};

export const DiabetesReelComposition = () => {
  return (
    <Composition
      id="DiabetesReel"
      component={DiabetesReel}
      durationInFrames={TOTAL_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

export const DiabetesReelV2Composition = () => {
  return (
    <Composition
      id="DiabetesReelV2"
      component={DiabetesReelV2}
      durationInFrames={V2_TOTAL_DURATION}
      fps={30}
      width={1080}
      height={1920}
      schema={diabetesReelV2Schema}
      defaultProps={diabetesReelV2DefaultProps}
    />
  );
};
