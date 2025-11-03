// Form Wrapper component is the form wrapper component for the application.

// Imports
import { twMerge } from "tailwind-merge";

// Form Wrapper Component
const FormWrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  // Return
  return (
    <div
      className={twMerge(
        `w-full h-full flex flex-col items-center justify-center`,
        className
      )}
    >
      {children}
    </div>
  );
};

// Export the Form Wrapper component
export default FormWrapper;
