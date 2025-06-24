"use client"
import { useState } from "react";
import Image from "next/image";
import articleDefaultImage from "../../../../../public/images/articleDefault.svg";

export default function ArticleImage({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) {
    const [imgSrc, setImgSrc] = useState(src);
    return (
      <Image
        src={imgSrc}
        alt={alt}
        onError={() => setImgSrc(articleDefaultImage)}
        {...props}
      />
    );
  }