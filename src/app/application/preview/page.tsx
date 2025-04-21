import BackButton from "@/components/BackButton/BackButton";
import styles from "../applicationCart.module.scss";
import Link from "next/link";
import Image from "next/image";

export default function PreviewApplication() {
    return (
        <>
        <div className={styles.topHeader}>
        <div className={styles.applicationCartHeader}>
          <BackButton />
          <span>Preview</span>
        </div>
      </div>

      <div className={styles.scrollableContainer}>
        <div id={styles.previewApplication}>
            <p className={styles.previewApplicationHeader}> Applying in</p>

            <div className={styles.previewApplicationBody}>
                <div className={styles.previewApplicationDiv}>
                    {/* <Image src={arrowRightIcon} alt="arrow right" width={20} height={20} /> */}
                    <p>Name of the Institute</p>
                    <span>Program Name</span>

                </div>
            </div>
        </div>
        </div>

        </>
    )
}
