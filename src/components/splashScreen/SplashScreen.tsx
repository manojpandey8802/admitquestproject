import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import animationData from "./SlashLottie.json";

const SplashScreen = () => {
  return (
    <>
    <div className="AnimateWrapper">
      <DynamicLottie animationData={animationData} loop={false} />
    </div>
    </>
  );
};

export default SplashScreen;
