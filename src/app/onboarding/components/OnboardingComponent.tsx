"use client";
import styles from "./onboarding.module.scss";
import Link from "next/link";
import BackButton from "@/components/BackButton/BackButton";
import Image from "next/image";
import {OnboardingProps} from "./onboarding";

const OnboardingComponent = ({
  normalText,
  highlightText,
  paraContent,
  currentStep,
  onNext,
  hideSkipButton,
}: OnboardingProps) => {

  const handleNextClick = () => {
      onNext(); // Call the onNext function passed as a prop
  };

  return (
    <>
      <div className={styles.onboardingWrapper}>
        <div className={styles.topHeader}>
          <BackButton />
          <Image
            src="./icons/horizontalLogo.svg"
            alt="Admit Quest"
            width={118}
            height={21}
            priority
          />
        </div>
        
        <div className={styles.onboardingDiv}>
          <div className={styles.slideLeft}>
            <Image
              className=""
              src={`./images/onboarding${currentStep}.svg`}
              alt="onboarding"
              width={200}
              height={200}
              priority
            />
            <div className={styles.textDiv}>
              <h4>
                {normalText} <span>{highlightText}</span>
              </h4>
              <p>{paraContent}</p>
            </div>
          </div>

          <div className={styles.slideIndicator}>
            <span className={currentStep === 1 ? styles.active : ""}></span>
            <span className={currentStep === 2 ? styles.active : ""}></span>
            <span className={currentStep === 3 ? styles.active : ""}></span>
          </div>

          <div
            className={`${styles.CTAWrapper} ${
              hideSkipButton ? styles.hideSkipButton : ""
            }`}
          >
            <Link href="/start-application">Skip</Link>
            <button onClick={handleNextClick}>Next</button>
            <Link href="/start-application" className={styles.nextPage}>Start</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default OnboardingComponent;
