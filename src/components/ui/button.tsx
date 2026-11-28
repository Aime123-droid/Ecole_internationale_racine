import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "destructive";
  size?: "default" | "sm" | "lg";
  asChild?: boolean;
}

const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
  const Comp = asChild ? React.Fragment : "button";

  const variants = {
    default: "bg-brand-main text-white hover:bg-brand-dark transition-colors",
    outline:
      "border border-brand-main bg-transparent text-brand-main hover:bg-brand-main hover:text-white transition-colors",
    ghost: "hover:bg-gray-100 hover:text-brand-dark transition-colors",
    destructive: "bg-red-600 text-white hover:bg-red-700 transition-colors",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 px-3",
    lg: "h-11 px-8",
  };

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium text-sm transition-all disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Button.displayName = "Button";

export { Button };
