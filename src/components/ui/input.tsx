import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "h-12 w-full rounded-full border border-white/10 bg-white/[0.055] px-5 font-body text-sm text-white outline-none transition-all duration-300 placeholder:text-muted/65 focus:border-gold/70 focus:bg-white/[0.08] focus:shadow-gold",
      className,
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
