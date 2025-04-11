import styles from "./filters.module.scss";
import Image from "next/image";
import filterUpIcon from "../../../../../public/icons/filterUp.svg";
import filterPositionIcon from "../../../../../public/icons/filterPotition.svg";
import varifiedIcon from "../../../../../public/icons/varified.svg";

const Filters = () => {
  return (
    <>
      <div id={styles.filtersWrapper}>
        <div className={styles.filtersDiv}>
          <button>
            <span>Total Fees Budget</span>
            <Image src={filterUpIcon} alt="rupee icon" width={12} height={12} />
          </button>
          <Image
            className={styles.filterPositionIcon}
            src={filterPositionIcon}
            alt="college features"
            width={24}
            height={25}
          />
          <div className={styles.filterContentDiv}>
            <p className={styles.filterTitle}>Fee Range</p>
            <input type="range" min={200000} max={5000000} />
          </div>
        </div>

        <div className={styles.filtersDiv}>
          <button>
            <span>College Features</span>
            <Image src={filterUpIcon} alt="rupee icon" width={12} height={12} />
          </button>
          <div className={styles.filterContentDiv}>
            <p className={styles.filterTitle}>College specific features</p>
            <div className={styles.collegeFeatureWrapper}>
              <div className={styles.collegeFeatureDiv}>
                <p>
                  <Image
                    alt="Verified"
                    src={varifiedIcon}
                    width={12}
                    height={12}
                    priority
                  />
                  Verified by Admitquest
                </p>

                <div className={styles.featureTypesDiv}>
                  <span className={styles.varifiedAdmitquest}>
                    Best College
                  </span>
                </div>
              </div>
              <div className={styles.collegeFeatureDiv}>
                <p>
                  <Image
                    alt="Verified"
                    src={varifiedIcon}
                    width={12}
                    height={12}
                    priority
                  />
                  Verified by Portals
                </p>

                <div className={styles.featureTypesDiv}>
                  <span className={styles.varifiedPortals}>hello</span>
                </div>
              </div>
              <div className={styles.collegeFeatureDiv}>
                <p>
                  <Image
                    alt="Verified"
                    src={varifiedIcon}
                    width={12}
                    height={12}
                    priority
                  />
                  Verified by College
                </p>

                <div className={styles.featureTypesDiv}>
                  <span className={styles.varifiedPortals}>Best Life</span>
                  <span className={styles.varifiedPortals}>Best Life</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.filtersDiv}>
          <button>
            <span>ROI %t</span>
            <Image src={filterUpIcon} alt="rupee icon" width={12} height={12} />
          </button>
        </div>
        <div className={styles.filtersDiv}>
          <button>
            <span>Exams Accepted</span>
            <Image src={filterUpIcon} alt="rupee icon" width={12} height={12} />
          </button>
        </div>
      </div>
    </>
  );
};

export default Filters;
