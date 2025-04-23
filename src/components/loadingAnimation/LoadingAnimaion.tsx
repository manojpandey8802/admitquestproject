import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import loadingAnimation from "../../../public/images/loadingAnimation.json";

const LoadingAnimation = () => {
  return (
    <>
    <div className="AnimateWrapper">
      <DynamicLottie animationData={loadingAnimation} loop={true} />
    </div>
    </>
  );
};

export default LoadingAnimation;
