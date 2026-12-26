import type { ComponentType } from "react";
import Tilt3D from "./Tilt3D";
import NumberPop from "./NumberPop";

export const demos: { name: string; Demo: ComponentType }[] = [
  { name: "3D tilt", Demo: Tilt3D },
  { name: "Number pop-in", Demo: NumberPop },
];