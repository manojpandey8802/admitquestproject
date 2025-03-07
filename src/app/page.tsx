"use client";
import { useEffect, useState } from "react";
import SplashScreen from "../components/splashScreen/SplashScreen";
import HomePage from "../components/HomePage/HomePage";
import Onboarding from "../components/onboarding/Onboarding";
import ChooseCourse from "../components/chooseCourse/ChooseCourse";

export default function Home() {
  const [showSplashScreen, setshowSplashScreen] = useState(true); // State to control visibility
  const [showHomePage, setShowHomePage] = useState(true); // New state for HomePage visibility
  const [currentOnboardingStep, setCurrentOnboardingStep] = useState(1); // New state for onboarding step
  const [showChooseCourse, setShowChooseCourse] = useState(false); // New state for ChooseCourse visibility

  useEffect(() => {
    const timer = setTimeout(() => {
      setshowSplashScreen(false); // Hide SplashScreen after 2 seconds
    }, 2000);

    return () => clearTimeout(timer); 
  }, []);

  const handleFindCollegesClick = () => {
    setShowHomePage(false); // Hide HomePage on button click
  };

  const handleSkipClick = () => {
    setShowChooseCourse(true); // Show ChooseCourse on skip
  };

  const handleNextClick = () => {
    if (currentOnboardingStep === 3) {
      setShowChooseCourse(true); // Show ChooseCourse if on the last step
    } else {
      setCurrentOnboardingStep(currentOnboardingStep + 1); // Move to the next onboarding step
    }
  };

  return (
    <>
      {showSplashScreen ? (
        <SplashScreen />
      ) : (
        <>
          {showHomePage && <HomePage onFindCollegesClick={handleFindCollegesClick} />}
          {!showHomePage && !showChooseCourse && ( // Check for ChooseCourse visibility
            <>
              {currentOnboardingStep === 1 && (
                <Onboarding
                  imageSrc="./onboarding1.svg"
                  normalText="Say Goodbye to "
                  highlightText="Spam Calls"
                  paraContent="Receive updates only from trusted colleges without unnecessary interruptions or spam."
                  buttonText="Next"
                  onNext={handleNextClick} // Pass the onNext handler
                  onSkip={handleSkipClick} // Pass the onSkip handler
                  currentStep={currentOnboardingStep} // Pass the current step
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
                  onSkip={handleSkipClick} // Pass the onSkip handler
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
          )}
          {showChooseCourse && <ChooseCourse />} {/* Show ChooseCourse when needed */}
        </>
      )}
    </>
  );
}
