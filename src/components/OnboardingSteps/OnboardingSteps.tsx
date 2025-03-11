"use client";
import { useState } from "react";
import Onboarding from "../Onboarding/Onboarding";

interface OnboardingStepsProps {
  onSkip: () => void;
  setShowChooseCourse: (show: boolean) => void;
}

export default function OnboardingSteps({
  onSkip,
  setShowChooseCourse,
}: OnboardingStepsProps) {
  const [currentOnboardingStep, setCurrentOnboardingStep] = useState(1);

  const handleNextClick = () => {
    if (currentOnboardingStep === 3) {
      setShowChooseCourse(true);
    } else {
      setCurrentOnboardingStep(currentOnboardingStep + 1);
    }
  };

  return (
    <>
      {currentOnboardingStep === 1 && (
        <Onboarding
          imageSrc="./onboarding1.svg"
          normalText="Say Goodbye to "
          highlightText="Spam Calls"
          paraContent="Receive updates only from trusted colleges without unnecessary interruptions or spam."
          buttonText="Next"
          onNext={handleNextClick}
          onSkip={onSkip}
          currentStep={currentOnboardingStep}
        />
      )}
      {currentOnboardingStep === 2 && (
        <Onboarding
          imageSrc="./onboarding2.svg"
          normalText="Apply & "
          highlightText="Earn Rewards"
          paraContent="Get exciting vouchers, gift cards and rewards when you apply to colleges through AdmitQuest."
          slideClass="slide-left"
          buttonText="Next"
          onNext={handleNextClick} // Pass the onNext handler
          onSkip={onSkip} // Pass the onSkip handler
          currentStep={currentOnboardingStep} // Pass the current step
        />
      )}
      {currentOnboardingStep === 3 && (
        <Onboarding
          imageSrc="./onboarding3.svg"
          normalText="Find your "
          highlightText="Perfect College"
          paraContent="Get personalized recommendations to discover the best college that matches your goals."
          slideClass="slide-left"
          buttonText="Start"
          onNext={handleNextClick} // Pass the onNext handler
          currentStep={currentOnboardingStep} // Pass the current step
          hideSkipButton="hideSkipButton"
        />
      )}
    </>
  );
}
