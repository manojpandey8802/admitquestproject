"use client"
import OnboardingComponent from "./components/OnboardingComponent";
import { useState } from "react";

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <>
      {currentStep === 1 && (
        <OnboardingComponent
          imageSrc="./onboarding1.svg"
          normalText="Say Goodbye to "
          highlightText="Spam Calls"
          paraContent="Receive updates only from trusted colleges without unnecessary interruptions or spam."
          currentStep={currentStep}
          onNext={handleNext}
        />
      )}
      {currentStep === 2 && (
        <OnboardingComponent
          imageSrc="./onboarding2.svg"
          normalText="Apply & "
          highlightText="Earn Rewards"
          paraContent="Get exciting vouchers, gift cards and rewards when you apply to colleges through AdmitQuest."
          currentStep={currentStep}
          onNext={handleNext}
        />
      )}
      {currentStep === 3 && (
        <OnboardingComponent
          imageSrc="./onboarding3.svg"
          normalText="Find your "
          highlightText="Perfect College"
          paraContent="Get personalized recommendations to discover the best college that matches your goals."
          hideSkipButton="hideSkipButton"
          currentStep={currentStep}
          onNext={handleNext}
        />
      )}
    </>
  );
};

export default Onboarding;