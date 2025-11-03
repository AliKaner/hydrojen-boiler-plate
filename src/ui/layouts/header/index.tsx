// Header component is the header layout component for the application.

// Imports
import {
  HEADER_HEIGHT,
  HEADER_WIDTH,
  HEADER_COLOR,
  HEADER_TEXT_COLOR,
  CONTENT_PADDING,
} from "@/constants/layout";
import { twMerge } from "tailwind-merge";

// Header Component
const Header = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  // Return
  return (
    <header
      className={twMerge(
        `w-full max-w-[${HEADER_WIDTH}px] mx-auto px-[${CONTENT_PADDING}px] h-[${HEADER_HEIGHT}px] bg-[${HEADER_COLOR}] text-[${HEADER_TEXT_COLOR}] flex items-center justify-between`,
        className
      )}
    >
      {children}
    </header>
  );
};

// Export the Header component
export default Header;
