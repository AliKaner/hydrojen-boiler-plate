// Auth Layout component is the authentication layout component for the application.

// Imports
import { Body } from "@/ui/layouts";
import { twMerge } from "tailwind-merge";
import SideImage from "@/ui/layouts/side-image";
import AuthFooter from "../auth-footer";

// Auth Layout Component
const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  // Return
  return (
    <main className={twMerge(`flex flex-col h-screen`)}>
      <Body>
        {children}
        <SideImage image="https://via.placeholder.com/150" />
      </Body>
      <AuthFooter />
    </main>
  );
};

// Export the Auth Layout component
export default AuthLayout;
