// Button component is the button component for the application.

// Imports
import { twMerge } from "tailwind-merge";
import { BUTTON_SIZE, BUTTON_VARIANT } from "@/constants/button";
// Button Size
const buttonSize = {
  [BUTTON_SIZE.SMALL]: "text-xs font-bold",
  [BUTTON_SIZE.MEDIUM]: "text-sm font-bold",
  [BUTTON_SIZE.LARGE]: "text-base font-bold",
};

// Button Variant
const buttonVariant = {
  [BUTTON_VARIANT.PRIMARY]: "bg-primary text-white",
  [BUTTON_VARIANT.SECONDARY]: "bg-secondary text-white",
  [BUTTON_VARIANT.TERTIARY]: "bg-tertiary text-white",
  [BUTTON_VARIANT.GHOST]: "bg-ghost text-white",
  [BUTTON_VARIANT.LINK]: "bg-link text-white",
};
// Props

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  text: string;
  type: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  size: "small" | "medium" | "large";
  variant: "primary" | "secondary" | "tertiary" | "ghost" | "link";
}

// Button Component
const Button = ({
  children,
  className,
  onClick,
  text,
  type,
  disabled,
  loading,
  ariaLabel,
  size,
  variant,
}: ButtonProps) => {
  // Classes
  const classes = twMerge(
    "flex items-center justify-center gap-2",
    className,
    buttonSize[size],
    buttonVariant[variant]
  );

  // Return
  return (
    <button
      className={classes}
      onClick={onClick}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {text}
      {children}
    </button>
  );
};

// Export the Button component
export default Button;
