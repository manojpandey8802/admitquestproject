"use client";
import { useState } from "react";
import HomePage from "../HomePage/HomePage";
import OnboardingSteps from "../OnboardingSteps/OnboardingSteps";
import ChooseCourse from "../ChooseCourse/ChooseCourse";

export default function MainContent() {
  const [showHomePage, setShowHomePage] = useState(true);
  const [showChooseCourse, setShowChooseCourse] = useState(false);

  const handleFindCollegesClick = () => {
    setShowHomePage(false);
  };

  const handleSkipClick = () => {
    setShowChooseCourse(true);
  };

  return (
    <>
      {showHomePage && <HomePage onFindCollegesClick={handleFindCollegesClick} />}
      {!showHomePage && !showChooseCourse && (
        <OnboardingSteps onSkip={handleSkipClick} setShowChooseCourse={setShowChooseCourse} />
      )}
      {showChooseCourse && <ChooseCourse />}
    </>
  );
}