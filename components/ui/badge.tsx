import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border-0 px-3 py-1.5 text-sm font-semibold w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1.5 [&>svg]:pointer-events-none apple-focus transition-all overflow-hidden backdrop-blur-sm",
  {
    variants: {
      variant: {
        default:
          "bg-primary/90 text-primary-foreground shadow-md [a&]:hover:bg-primary [a&]:hover:shadow-lg",
        secondary:
          "bg-secondary/80 text-secondary-foreground shadow-sm ring-1 ring-black/5 [a&]:hover:bg-secondary/90 [a&]:hover:shadow-md backdrop-blur-sm",
        destructive:
          "bg-destructive/90 text-white shadow-md [a&]:hover:bg-destructive [a&]:hover:shadow-lg",
        outline:
          "text-foreground bg-background/80 ring-1 ring-border shadow-sm [a&]:hover:bg-accent/50 [a&]:hover:text-accent-foreground backdrop-blur-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
