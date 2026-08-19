import "./index.css";
import { MyComposition, DiabetesReelComposition } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <DiabetesReelComposition />
      <MyComposition />
    </>
  );
};
