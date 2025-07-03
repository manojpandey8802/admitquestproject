import styles from "../../applicationCart.module.scss";
import Image from "next/image";
import arrowgray from "../../../../../public/icons/arrowgray.svg";
import addOnpackage from "../../../../../public/icons/addOnpackage.svg";
import addApplicationSVG from "../../../../../public/icons/addApplication.svg";

export default function AddonPackage() {
  return (
    <>
      <div id={styles.addonPackageWrapper}>
        <Image
          src={arrowgray}
          alt="arrowgray"
          width={16}
          height={16}
          className={styles.arrowImage}
        />
        <div className={styles.addonPackageHeader}>
          <Image src={addOnpackage} alt="info" width={24} height={24} />
          <div className={styles.addOnInfo}>
            <h3>Add-on Packages</h3>
            <p>
              Apply to additional colleges and increase your chances of getting
              admitted.
            </p>
          </div>
        </div>

        <div className={styles.addonPackageBody}>
          <div className={styles.addonPackageItem}>
            <p className={styles.addonPackageItemTitle}>
              <span>Pay just ₹320 extra for</span> <span>(1/2)</span>
            </p>

            <button>
              <Image src={addApplicationSVG} alt="" width={16} height={16} />
              Add this Package
            </button>
          </div>
          <div className={styles.addonPackageItem}>
            <p className={styles.addonPackageItemTitle}>
              <span>Pay just ₹320 extra for</span> <span>(1/2)</span>
            </p>

            <button>
              <Image src={addApplicationSVG} alt="" width={16} height={16} />
              Add this Package
            </button>
          </div>
          <div className={styles.addonPackageItem}>
            <p className={styles.addonPackageItemTitle}>
              <span>Pay just ₹320 extra for</span> <span>(1/2)</span>
            </p>

            <button>
              <Image src={addApplicationSVG} alt="" width={16} height={16} />
              Add this Package
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
