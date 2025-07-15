import styles from "../../applicationCart.module.scss";
import Image from "next/image";
import arrowgray from "../../../../../public/icons/arrowgray.svg";
import addOnpackage from "../../../../../public/icons/addOnpackage.svg";
import addApplicationSVG from "../../../../../public/icons/addApplication.svg";
import { Application } from "@/types/application";
import CollegeLogo from "@/components/LogoErrorHandle";


export default function AddonPackage({ application }: { application: Application }) {
  return (
    <>
    {application.packages && application.packages.length > 0 && 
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
          {application.packages && application.packages.length > 0 ? (
            application.packages.map((pkg, idx) => (
              <div className={styles.addonPackageItem} key={idx}>
                <p className={styles.addonPackageItemTitle}>
                  <span>Pay just ₹{pkg.extraValue} extra for</span> <span>({idx + 1}/{application.packages.length})</span>
                </p>
                <div className={styles.collegeListingParent}>
                {pkg.other_institutes.map((inst, i) => (
                  <div className={styles.collegeListingDiv} key={i}>
                    <div className={styles.collegeDetails}>
                      <CollegeLogo 
                        logo={inst.logo}
                        name={inst.name}
                      />
                      <div>
                        <h3 className={styles.collegeName}>{inst.name}</h3>
                        <p className={styles.collegeLocation}>{inst.city_name}</p>
                        <div className={styles.collegeRatingandNirf}>
                    {inst.google_rating !== null && (
                      <span>
                        <b>{inst.google_rating}</b>/5
                        <Image
                          src="/icons/googleIcon.svg"
                          alt=""
                          width={14}
                          height={14}
                        />
                      </span>
                    )}

                    {inst.institute_ranking !== null &&
                      inst.institute_ranking.length > 0 && (
                        <span>
                          <b>#{inst.institute_ranking[0].rank}</b>&nbsp;
                          {inst.institute_ranking[0].ranking_body}
                        </span>
                      )}
                  </div>
                      </div>
                    </div>
                  </div>
                ))}
                </div>
                <button>
                  <Image src={addApplicationSVG} alt="" width={16} height={16} />
                  Add this Package
                </button>
              </div>
            ))
          ) : (
            <div>No add-on packages available.</div>
          )}
        </div>
      </div>
    }
    </>
  );
}
