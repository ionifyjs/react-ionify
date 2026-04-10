import * as React from "react";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "ghost";
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", className = "", ...props }, ref) => {
    const base = "ionify-button";
    const v =
      variant === "secondary"
        ? "ionify-button--secondary"
        : variant === "ghost"
          ? "ionify-button--ghost"
          : "";
    const cn = [base, v, className].filter(Boolean).join(" ");
    return <button ref={ref} className={cn} {...props} />;
  },
);
Button.displayName = "Button";
