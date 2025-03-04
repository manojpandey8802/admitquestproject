import Image from "next/image";
import styles from "../../../styles/components/chooseCourse.module.scss";
import TopHeader from "./TopHeader";

const ChooseCourse = () => {
  return (
    <>
      <div className={styles.chooseCourseWrapper}>
        <TopHeader hideButton={"no"} />
        <div className={styles.chooseCourseDiv}>
          <div className={styles.chooseCourseTextImgDiv}>
            <Image
              src="./chooseCourse.svg"
              alt="Choose Course"
              width={78}
              height={64}
              priority
            />
            <h3>What's your preferred course of study?</h3>
            <p>Select the program that best matches your interests!</p>
          </div>

          <div className={styles.courseSelectorDiv}>
            <select name="" id="" defaultValue="">
              <option value="" disabled>
                Select your course
              </option>
              <option value="">MBA</option>
              <option value="">Bsc</option>
              <option value="">BCA</option>
              <option value="">CAS</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChooseCourse;
