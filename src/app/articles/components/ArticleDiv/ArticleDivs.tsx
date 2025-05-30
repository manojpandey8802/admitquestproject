import Link from "next/link";
import Image from "next/image";
import grayArrow from "../../../../../public/icons/grayArrow.svg";
import fireIocn from "../../../../../public/icons/fireIcon.svg";
import styles from "../../ArticleListing.module.scss";
import test from "../../../../../public/images/testthis.png";

interface articleListingTypes{
  smallView : boolean;
}

export default function ArticleDivs({ smallView }: articleListingTypes) {
    return (
        <Link href="/" className={`${styles.articleDataDiv} ${smallView ? styles.smallWidthDivs : ''}`}>
              <Image
                src={test}
                alt="Article Image"
                width={240}
                height={160}
                className={styles.articleImage}
              />
              <div className={styles.articleInfo}>
                <span>College admission</span>
                <p>
                  University of Mumbai course admission is both entrance and
                  merit-based. Get more admission on MU admission 2025 now!
                </p>
                <span>24th March 2025</span>
              </div>
              <Image
                src={grayArrow}
                alt="Article Image"
                width={16}
                height={24}
                className={styles.articleArrow}
              />

              <div className={styles.admissionAlert}>
                <Image
                  src={fireIocn}
                  alt="Article Image"
                  width={16}
                  height={16}
                  className={styles.articleArrow}
                />
               <p>Admission Alert</p>
              </div>
            </Link>
    );
}