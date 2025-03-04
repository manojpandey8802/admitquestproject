import Image from "next/image";
import styles from "../../../styles/components/onboarding.module.scss";
import TopHeader from "./TopHeader";



const Onboarding = (props:any) => {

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

  return (
    <>
      <div className={styles.onboardingWrapper}>
        <TopHeader hideButton="hideButton"/>
        <div className={styles.onboardingDiv}>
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

          <div className={styles.CTAWrapper}>
            <button onClick={handleSkipClick}>Skip</button>
            <button onClick={handleNextClick}>{props.buttonText}</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Onboarding;
