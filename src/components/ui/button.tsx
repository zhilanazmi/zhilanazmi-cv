import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground border-[3px] border-border shadow-[4px_4px_0_hsl(var(--border))] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_hsl(var(--border))] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-lg",
        destructive: "bg-destructive text-destructive-foreground border-[3px] border-border shadow-[4px_4px_0_hsl(var(--border))] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_hsl(var(--border))] rounded-lg",
        outline: "border-[3px] border-border bg-accent text-foreground shadow-[4px_4px_0_hsl(var(--border))] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_hsl(var(--border))] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-lg",
        secondary: "bg-secondary text-secondary-foreground border-[3px] border-border shadow-[4px_4px_0_hsl(var(--border))] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_hsl(var(--border))] rounded-lg",
        ghost: "hover:bg-accent hover:text-accent-foreground rounded-md",
        link: "text-foreground underline-offset-4 hover:underline font-bold",
        hero: "bg-primary text-primary-foreground border-[3px] border-border shadow-[6px_6px_0_hsl(var(--border))] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_hsl(var(--border))] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none font-display text-lg uppercase tracking-wider rounded-lg",
        icon: "bg-accent text-foreground border-[2px] border-border shadow-[3px_3px_0_hsl(var(--border))] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0_hsl(var(--border))] rounded-lg",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-lg px-8 text-base",
        xl: "h-14 rounded-lg px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
