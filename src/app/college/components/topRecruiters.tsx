import Image from "next/image";
import styles from "../collegePage.module.scss";
import demoImage from "../../../../public/images/books.png";

export default function TopRecruiters() {
  return (
    <>
      <div id={styles.topRecruitersWrapper}>
        <h2>Top Recruiters</h2>
        <div className={styles.topRecruitersParent}>
          <div className={styles.topRecruitersDiv}>
            <Image alt="" src={demoImage} width={24} height={24} />
            Amazon
          </div>
          <div className={styles.topRecruitersDiv}>
            <Image alt="" src={demoImage} width={24} height={24} />
            Amazon
          </div>
        </div>
      </div>
    </>
  );
}
