import defaultLogo from "../../public/images/collegeDefaultLogo.svg";
import Image from "next/image";
import { useState } from "react";

interface CollegeLogoProps {
    logo: string | null;
    name: string;
    width?: number;
    height?: number;
  }
  
  const CollegeLogo = ({ logo, name, width = 32, height = 32 }: CollegeLogoProps) => {
    const [hasError, setHasError] = useState(false);
  
    return (
      <Image
        src={hasError ? defaultLogo : (logo || defaultLogo)}
        alt={name}
        width={width}
        height={height}
        unoptimized
        onError={() => setHasError(true)}
      />
    );
  };

  export default CollegeLogo;