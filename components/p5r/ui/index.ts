// Reusable Persona 5 Royal (Blue Edition) UI primitives — shadcn/ui-style API.
// Every primitive owns its own co-located *.module.css file.

export {
  P5RBadge,
  p5rBadgeVariants,
  type P5RBadgeProps,
} from "./badge/badge";

export {
  P5RButton,
  p5rButtonVariants,
  type P5RButtonProps,
} from "./button/button";

export {
  P5RCard,
  P5RCardContent,
  P5RCardDescription,
  P5RCardFooter,
  P5RCardHeader,
  P5RCardTitle,
  p5rCardVariants,
  type P5RCardProps,
} from "./card/card";

export { P5RChip, type P5RChipProps } from "./chip/chip";

export {
  P5RDialog,
  P5RDialogBody,
  P5RDialogDescription,
  P5RDialogFooter,
  P5RDialogHeader,
  P5RDialogTitle,
  type P5RDialogProps,
} from "./dialog/dialog";

export { P5RDialogueBox, type P5RDialogueBoxProps } from "./dialogue-box/dialogue-box";

export { P5RField, P5RInput, P5RLabel, P5RSelect, P5RTextarea } from "./field/field";

export {
  P5RKbd,
  P5RKbdGroup,
  p5rKbdVariants,
  type P5RKbdProps,
} from "./kbd/kbd";

export {
  P5RPageBanner,
  P5RPageBannerAccent,
  P5RPageBannerDescription,
  P5RPageBannerTitle,
} from "./page-banner/page-banner";

export { P5RRansomText } from "./ransom-text/ransom-text";
export { P5RRibbon } from "./ribbon/ribbon";

// Re-export motion primitive & graphic shapes for convenience
export { P5RSlam } from "../P5RMotionPrimitives";
export {
  P5RArrow,
  P5RCloseIcon,
  P5RMaskEye,
  P5RMenuIcon,
  P5RStar,
  P5RStarburst,
} from "../P5RShapes";
