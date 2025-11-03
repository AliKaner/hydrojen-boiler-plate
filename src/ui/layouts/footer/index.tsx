// Footer component is the footer layout component for the application.

// Imports
import {
  CONTENT_PADDING,
  FOOTER_HEIGHT,
  FOOTER_WIDTH,
  FOOTER_COLOR,
  FOOTER_TEXT_COLOR,
} from "@/constants/layout";
import { twMerge } from "tailwind-merge";

// Footer Component
const Footer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  // Return
  return (
    <footer
      className={twMerge(
        `w-full max-w-[${FOOTER_WIDTH}px] mx-auto px-[${CONTENT_PADDING}px] h-[${FOOTER_HEIGHT}px] bg-[${FOOTER_COLOR}] text-[${FOOTER_TEXT_COLOR}] flex items-center justify-center`,
        className
      )}
    >
      {children}
    </footer>
  );
};

// Export the Footer component
export default Footer;
