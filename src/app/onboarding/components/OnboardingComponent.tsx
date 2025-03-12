"use client"
import styles from "./onboarding.module.scss";
import Link from "next/link";
// import BackButton from "@/components/BackButton/BackButton";
import Image from "next/image";

interface OnboardingProps {
  imageSrc: string;
  normalText: string;
  highlightText: string;
  paraContent: string;
  buttonText: string;
  currentStep: number;
  onNext: () => void;
  hideSkipButton?: string;
}

const OnboardingComponent = ({imageSrc,
  normalText,
  highlightText,
  paraContent,
  buttonText,
  currentStep,
  onNext,
  hideSkipButton}:OnboardingProps) => {
  
  const handleNextClick = () => {
    if (currentStep === 3) {
      // For step 3, navigate to choosecourse instead of calling onNext
      window.location.href = '/choosecourse';
    } else if (onNext) {
      onNext(); // Call the onNext function passed as a prop
    }
  };

    return (
        <>
          <div className={styles.onboardingWrapper}>
            {/* <BackButton onClick={handleBackClick} /> */}
            <div className={styles.onboardingDiv}>
              <div className={styles.slideLeft}>
                <Image
                  className=""
                  src={imageSrc}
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
                <span
                  className={currentStep === 1 ? styles.active : ""}
                ></span>
                <span
                  className={currentStep === 2 ? styles.active : ""}
                ></span>
                <span
                  className={currentStep === 3 ? styles.active : ""}
                ></span>
              </div>
    
              <div
                className={`${styles.CTAWrapper} ${hideSkipButton ? styles.hideSkipButton : ''}`}
              >
                <Link href="/choosecourse">Skip</Link>
                <button onClick={handleNextClick}>{buttonText}</button>
              </div>
            </div>
          </div>
        </>
      );
}

export default OnboardingComponent;