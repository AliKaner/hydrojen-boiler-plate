// Body component is the main layout component for the application.

// Imports
import { CONTENT_PADDING, CONTENT_WIDTH } from "@/constants/layout";
import { twMerge } from "tailwind-merge";

// Body Component
const Body = ({
  children,
  className,
  flexDirection = "column",
}: {
  children: React.ReactNode;
  className?: string;
  flexDirection?:
    | "column"
    | "row"
    | "column-reverse"
    | "row-reverse"
    | "wrap"
    | "wrap-reverse"
    | "nowrap"
    | "initial"
    | "inherit";
}) => {
  // Return
  return (
    <body
      className={twMerge(
        `w-full max-w-[${CONTENT_WIDTH}px] mx-auto px-[${CONTENT_PADDING}px] flex flex-${flexDirection}`,
        className
      )}
    >
      {children}
    </body>
  );
};

// Export the Body component
export default Body;
