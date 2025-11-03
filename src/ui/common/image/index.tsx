// Image component is the image component for the application.

// Imports
import { twMerge } from "tailwind-merge";
import Image from "next/image";

// Image Component
const ImageComponent = ({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  loading = "lazy",
  placeholder = "empty",
  objectFit = "contain",
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  loading?: "lazy" | "eager";
  placeholder?: "blur" | "empty";
  objectFit?: "contain" | "cover" | "fill" | "none" | "scale-down";
  objectPosition?: "center" | "top" | "bottom" | "left" | "right";
}) => {
  // Return
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      loading={loading}
      placeholder={placeholder}
      objectFit={objectFit}
      objectPosition={objectPosition}
    />
  );
};

// Export the Image component
export default ImageComponent;
