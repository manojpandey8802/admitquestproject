import Link from "next/link";
import Image from "next/image";
import demoImage from "../../../../public/images/books.png";
import whiteStar from "../../../../public/icons/whiteStar.svg";
import styles from "../collegePage.module.scss";
import googleIcon from "../../../../public/icons/googleIcon.svg";

export default function HeroSection() {
  return (
    <>
      <div id={styles.heroSectionWrapper}>
        <Image
          className={styles.heroImage}
          alt=""
          src={demoImage}
          // width={100}
          height={200}
        />

        <div className={styles.absoluteContentDiv}>
          <div className={styles.topSection}>
            <Link href={"/"}>Hello</Link>
            <span>
              <Image alt="" src={whiteStar} width={12} height={12} />
              15 Photos
            </span>
          </div>

          <div className={styles.instituteDetailsDiv}>
            <div className={styles.imageDiv}>
              <Image alt="" src={demoImage} width={20} height={20} />
            </div>

            <div className={styles.collegeDetails}>
              <h1>Lovely Professional University</h1>
              <span className={styles.location}>Jalandhar, Punjab</span>

              <div className={styles.highlightSpanDiv}>
                <span className={styles.highlightSpan}>
                  <Image alt="" src={googleIcon} width={20} height={20} />
                  <b>4.5</b>/5 Google Rating
                </span>
                <span className={styles.highlightSpan}>
                  <b>#34</b> NIRF Ranking
                </span>
              </div>
              <span className={styles.lastDate}>
                <p>Last date to apply 23rd Feb</p>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
