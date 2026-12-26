import type { ComponentType } from "react";
import Tilt3D from "./Tilt3D";
import NumberPop from "./NumberPop";
import TextSwap from "./TextSwap";
import Confetti from "./Confetti";
import GooeyPlus from "./GooeyPlus";
import IconSwap from "./IconSwap";
import SuccessCheck from "./SuccessCheck";
import AvatarGroup from "./AvatarGroup";
import CardStack from "./CardStack";
import ErrorShake from "./ErrorShake";
import InputDissolve from "./InputDissolve";
import SkeletonReveal from "./SkeletonReveal";
import TextReveal from "./TextReveal";
import ShimmerText from "./ShimmerText";
import OrganicShimmer from "./OrganicShimmer";
import DropdownMorph from "./DropdownMorph";
import Toast from "./Toast";
import LikeButton from "./LikeButton";
import LearnMore from "./LearnMore";
import CheckboxCheck from "./CheckboxCheck";
import HoldToShip from "./HoldToShip";

export const demos: { name: string; Demo: ComponentType }[] = [
  { name: "3D tilt", Demo: Tilt3D },
  { name: "Number pop-in", Demo: NumberPop },
  { name: "Text state swaps", Demo: TextSwap },
  { name: "Confetti burst", Demo: Confetti },
  { name: "Gooey plus reveal", Demo: GooeyPlus },
  { name: "Icon swap", Demo: IconSwap },
  { name: "Success check", Demo: SuccessCheck },
  { name: "Avatar group hover", Demo: AvatarGroup },
  { name: "Card stack hover", Demo: CardStack },
  { name: "Error state shake", Demo: ErrorShake },
  { name: "Input clear with dissolve", Demo: InputDissolve },
  { name: "Skeleton loader and reveal", Demo: SkeletonReveal },
  { name: "Text reveal", Demo: TextReveal },
  { name: "Shimmer text", Demo: ShimmerText },
  { name: "Organic shimmer", Demo: OrganicShimmer },
  { name: "Dropdown menu morph", Demo: DropdownMorph },
  { name: "Toast open/close", Demo: Toast },
  { name: "Like button", Demo: LikeButton },
  { name: "Learn more hover", Demo: LearnMore },
  { name: "Checkbox check", Demo: CheckboxCheck },
    { name: "Hold to ship (bonus)", Demo: HoldToShip },
];