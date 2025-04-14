import styles from "./programSelector.module.scss";
import Image from "next/image";
import closeButtonIcon from "../../../../../public/icons/closeButton.svg";
import collegeTempLogo from "../../../../../public/images/collegeTempLogo.png";
import arrowDownIcon from "../../../../../public/icons/arrow.svg";
import plusIcon from "../../../../../public/icons/plusIcon.svg";

interface ProgramSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCourse: string;
  courses: {
    count: number;
    list: Array<{
      program_id: number;
      institute_program_id: number;
      name: string;
    }>;
  };
  instituteLogo: string;
  instituteName: string;
  instituteCity: string;
  instituteState: string;
  courseName: string;
}

const ProgramSelector = ({
  isOpen,
  onClose,
  selectedCourse,
  courses,
  instituteLogo,
  instituteName,
  courseName,
  instituteCity,
  instituteState,
}: ProgramSelectorProps) => {

  if (!isOpen) return null;

  return (
    <>
      <div id={styles.courseProgramWrapper}>
        <div className={styles.modalDiv}>
          <button className={styles.closeModalButton} onClick={onClose}>
            <Image src={closeButtonIcon} alt="close" width={20} height={20} />
          </button>

          <div className={styles.collegeNameLocation}>
            <Image
              src={instituteLogo || collegeTempLogo}
              alt="college"
              width={64}
              height={64}
              priority
            />
            <div>
              <p>
                {instituteName}
              </p>
              <span>{instituteCity}, {instituteState}</span>
            </div>
          </div>

          <div className={styles.programAndCourseWrap}>
          <div className={styles.choosenCourseNameWrapper}>
            <div className={styles.choosenCourseName}>
              <p>Applying for Course</p>
              <span>{courseName} <Image src={arrowDownIcon} alt="downArrow" width={24} height={24} priority /></span>
            </div>
          </div>

          <h3>Select a Program</h3>

          <div className={styles.programsList}>
            {courses.list.map((course, index) => (
              <div className={styles.programItem} key={index}>
                <label htmlFor={`programName-${index}`}>
                  {course.name}
                </label>
                <input
                  type="radio"
                  name="programName"
                  id={`programName-${index}`}
                  value={course.program_id}
                />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.nextButtonWrapper}>
        <button className={styles.nextButton}>
          <Image src={plusIcon} alt="arrowRight" width={24} height={24} priority />
          <p>Choose and Confirm</p>
        </button>
        </div>
        </div>


      </div>
      <div
        className={`${styles.fadeLayer} ${styles.collegeDetailsModalFadeLayer}`}
      ></div>
    </>
  );
};

export default ProgramSelector;
