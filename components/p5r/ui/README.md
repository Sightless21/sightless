# Persona 5 Royal UI Primitives (`@/components/p5r/ui`)

Reusable, composable UI components modeled after **shadcn/ui** conventions (`cva` variants, `cn` class merging, `data-slot` attributes, forwarded native props), with **co-located CSS Modules** so nothing leaks into `globals.css`.

## Available Components

| Component | Path | Purpose |
| --- | --- | --- |
| `P5RButton`, `p5rButtonVariants` | `button/` | Skewed comic button (`blue`, `paper`, `ink`, `ghost`; `sm`, `default`, `lg`, `icon`; `font: p5 \| clean`) |
| `P5RBadge`, `p5rBadgeVariants` | `badge/` | Skewed status/eyebrow tag (`blue`, `paper`, `ink`; `font: p5 \| clean`) |
| `P5RChip` | `chip/` | Filter toggle pill (`active`, `font: p5 \| clean`) |
| `P5RCard` + sub-parts | `card/` | `P5RCard`, `Header`, `Title`, `Description`, `Content`, `Footer` (`paper`, `blue`, `ink`, `interactive`) |
| `P5RPageBanner` + sub-parts | `page-banner/` | Diagonal section hero header (`font: p5 \| clean`) |
| `P5RDialog` + sub-parts | `dialog/` | Accessible animated modal with Escape & backdrop close |
| `P5RField`, `P5RLabel`, `P5RInput`, `P5RTextarea`, `P5RSelect` | `field/` | Consistent P5R comic form controls |
| `P5RDialogueBox` | `dialogue-box/` | Iconic speech box with skewed speaker nameplate |
| `P5RRibbon` | `ribbon/` | Tilted infinite marquee strip |
| `P5RRansomText` | `ransom-text/` | Animated cutout ransom-note headline |

## Example

```tsx
import Link from "next/link";
import {
  P5RBadge,
  P5RButton,
  P5RCard,
  P5RCardContent,
  P5RCardDescription,
  P5RCardFooter,
  P5RCardHeader,
  P5RCardTitle,
  p5rButtonVariants,
} from "@/components/p5r/ui";

export function Example() {
  return (
    <P5RCard variant="paper" interactive>
      <P5RCardHeader>
        <P5RBadge variant="blue">Mission 01</P5RBadge>
        <P5RCardTitle>New Target</P5RCardTitle>
        <P5RCardDescription>Reusable just like shadcn/ui.</P5RCardDescription>
      </P5RCardHeader>
      <P5RCardContent>Body content goes here.</P5RCardContent>
      <P5RCardFooter>
        <P5RButton variant="blue" size="sm">Confirm</P5RButton>
        <Link href="/work" className={p5rButtonVariants({ variant: "ink", size: "sm" })}>
          Open Link
        </Link>
      </P5RCardFooter>
    </P5RCard>
  );
}
```
