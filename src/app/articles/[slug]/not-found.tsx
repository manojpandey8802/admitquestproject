"use client";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import animation404 from "../../../../public/images/404Lottie.json";
import horizontalLogo from "../../../../public/icons/horizontalLogo.svg"

export default function NotFoundDefault() {
  return (
    <>
      <div id="notFoundPage">
        <div className="topLogo">
          <Image
            src={horizontalLogo}
            alt="Admit Quest"
            width={118}
            height={21}
            priority
          />
        </div>
        <div className="notFoundWrapper">
        <DynamicLottie animationData={animation404} loop={false} />
          <p>Page not found</p>
          <span>
            Oops! This page isn&apos;t on the syllabus.
            <br />
            Head back to homepage.
          </span>
          <Link href="/">Take Me Home</Link>
        </div>
      </div>
    </>
  );
}




// const SplashScreen = () => {
//   return (
//     <>
//     <div className="AnimateWrapper">
//       <DynamicLottie animationData={animationData} loop={false} />
//     </div>
//     </>
//   );
// };

// export default SplashScreen;
