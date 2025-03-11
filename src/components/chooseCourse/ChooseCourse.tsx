import Image from "next/image";
import styles from "./chooseCourse.module.scss";
import TopHeader from "../TopHeader/TopHeader";
import SelectCoursePopup from "../SelectCoursePopup/SelectCoursePopup";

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
            <div className={styles.defaultCourse}>
              <span className={styles.choosen}>MBA/PGDM</span>
              <span>BTech</span>
              <span>BSc</span>
              <span>MSc</span>
              <span>BCom</span>
              <span>
                <Image
                  src="./moreCourse.svg"
                  alt="More Course"
                  width={100}
                  height={21}
                />
              </span>
            </div>

            <button>Start</button>
          </div>
        </div>
      </div>
      <SelectCoursePopup/>
    </>
  );
};

export default ChooseCourse;
