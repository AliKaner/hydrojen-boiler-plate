// Side Image component is the side image layout component for the application.

// Imports
import ImageComponent from "@/ui/common/image";
import { twMerge } from "tailwind-merge";

// Side Image Component
const SideImage = ({
  className,
  image,
}: {
  className?: string;
  image: string;
}) => {
  // Return
  return (
    <div
      className={twMerge(
        `w-full h-full flex items-center justify-center `,
        className
      )}
    >
      <ImageComponent
        src={image}
        alt="Side Image"
        width={500}
        height={500}
        objectFit="fill"
        objectPosition="center"
      />
    </div>
  );
};

// Export the Side Image component
export default SideImage;
