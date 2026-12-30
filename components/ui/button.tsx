import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
const variants = cva(
  "cy-action inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 type-control transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
  {
    variants: {
      variant: {
        default: "bg-brand text-white hover:bg-blue-800",
        outline: "border border-current hover:bg-black/5",
      },
    },
    defaultVariants: { variant: "default" },
  },
);
export function Button({
  asChild,
  variant,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"button"> & {
  asChild?: boolean;
  variant?: "default" | "outline";
}) {
  const C = asChild ? Slot : "button";
  return (
    <C className={twMerge(clsx(variants({ variant }), className))} {...props} />
  );
}
