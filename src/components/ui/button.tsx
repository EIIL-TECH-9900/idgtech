import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
const variants = cva("btn", {
  variants: {
    variant: { default: "primary", outline: "outlineBtn", white: "whiteBtn" },
  },
  defaultVariants: { variant: "default" },
});
export function Button({
  asChild,
  variant,
  className,
  ...props
}: ComponentProps<"button"> & {
  asChild?: boolean;
  variant?: "outline" | "white" | "default";
}) {
  const Root = asChild ? Slot : "button";
  return <Root className={variants({ variant, className })} {...props} />;
}
