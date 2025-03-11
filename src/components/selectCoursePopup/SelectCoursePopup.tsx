import TopHeader from "../TopHeader/TopHeader";
import styles from "./selectCoursePopup.module.scss";
const SelectCoursePopup = () => {
    
  return (
    <>
      <div className={styles.selectCourseWrapper}>
        <TopHeader hideLogo="hideLogo" text={["Select Course"]} />

        <div className={styles.selectCourseDiv}>
          <div className={styles.SearchBoxDiv}>
            <input type="text"  placeholder="Search" />
          </div>

          <div className={styles.courseSearchDiv}>
            <span>BTech/BE</span>
            <span className={styles.selected}>MBA</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default SelectCoursePopup;
