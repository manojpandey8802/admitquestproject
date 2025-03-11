import Image from "next/image";
import styles from "./onboarding.module.scss";
import TopHeader from "../TopHeader/TopHeader";
import BackButton from "../BackButton/BackButton";

const Onboarding = (props: any) => {
  const handleNextClick = () => {
    if (props.onNext) {
      props.onNext(); // Call the onNext function passed as a prop
    }
  };

  const handleSkipClick = () => {
    if (props.onSkip) {
      props.onSkip(); // Call the onSkip function passed as a prop
    }
  };

  const handleBackClick = () => {
    if (props.onBack) {
      props.onBack();
    }
  };

  return (
    <>
      <div className={styles.onboardingWrapper}>
        <BackButton onClick={handleBackClick} />
        <div className={styles.onboardingDiv}>
          <div className={styles.slideLeft}>
            <Image
              className=""
              src={props.imageSrc}
              alt="onboarding"
              width={200}
              height={200}
              priority
            />
            <div className={styles.textDiv}>
              <h4>
                {props.normalText} <span>{props.highlightText}</span>
              </h4>
              <p>{props.paraContent}</p>
            </div>
          </div>

          <div className={styles.slideIndicator}>
            <span
              className={props.currentStep === 1 ? styles.active : ""}
            ></span>
            <span
              className={props.currentStep === 2 ? styles.active : ""}
            ></span>
            <span
              className={props.currentStep === 3 ? styles.active : ""}
            ></span>
          </div>

          <div
            className={`${styles.CTAWrapper} ${styles[props.hideSkipButton]}`}
          >
            <button onClick={handleSkipClick}>Skip</button>
            <button onClick={handleNextClick}>{props.buttonText}</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Onboarding;
