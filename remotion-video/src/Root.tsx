import "./index.css";
import { MyComposition, DiabetesReelComposition, DiabetesReelV2Composition } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <DiabetesReelV2Composition />
      <DiabetesReelComposition />
      <MyComposition />
    </>
  );
};
