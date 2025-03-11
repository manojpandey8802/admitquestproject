"use client";
import { useState } from "react";
import Onboarding from "../Onboarding/Onboarding";
import HomePage from "../HomePage/HomePage";

interface OnboardingStepsProps {
  onSkip: () => void;
  setShowChooseCourse: (show: boolean) => void;
}

export default function OnboardingSteps({
  onSkip,
  setShowChooseCourse,
}: OnboardingStepsProps) {
  const [currentOnboardingStep, setCurrentOnboardingStep] = useState(1);
  const [showHomePage, setShowHomePage] = useState(false);

  const handleNextClick = () => {
    if (currentOnboardingStep === 3) {
      setShowChooseCourse(true);
    } else {
      setCurrentOnboardingStep(currentOnboardingStep + 1);
    }
  };

  const handleBackClick = () => {
    if (currentOnboardingStep === 1) {
      setShowHomePage(true); // Show HomePage component
    } else {
      setCurrentOnboardingStep(currentOnboardingStep - 1);
    }
  };

  const handleFindCollegesClick = () => {
    setShowHomePage(false); // Hide HomePage and show onboarding
  };

  if (showHomePage) {
    return <HomePage onFindCollegesClick={handleFindCollegesClick} />;
  }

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
          onBack={handleBackClick}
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
          onNext={handleNextClick}
          onSkip={onSkip}
          onBack={handleBackClick}
          currentStep={currentOnboardingStep}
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
          onNext={handleNextClick}
          onSkip={onSkip}
          onBack={handleBackClick}
          currentStep={currentOnboardingStep}
          hideSkipButton="hideSkipButton"
        />
      )}
    </>
  );
}
