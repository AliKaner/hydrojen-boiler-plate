// Sidebar component is the sidebar layout component for the application.

// Imports
import {
  SIDEBAR_WIDTH,
  SIDEBAR_COLOR,
  SIDEBAR_TEXT_COLOR,
  CONTENT_PADDING,
} from "@/constants/layout";
import { twMerge } from "tailwind-merge";

// Sidebar Component
const Sidebar = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  // Return
  return (
    <aside
      className={twMerge(
        `w-[${SIDEBAR_WIDTH}px] h-full bg-[${SIDEBAR_COLOR}] text-[${SIDEBAR_TEXT_COLOR}] flex flex-col items-center justify-center px-[${CONTENT_PADDING}px] fixed left-0 top-0`,
        className
      )}
    >
      {children}
    </aside>
  );
};

// Export the Sidebar component
export default Sidebar;
