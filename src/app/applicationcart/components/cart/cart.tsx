import styles from "../../applicationCart.module.scss";
import Image from "next/image";
import defaultImage from "../../../../../public/images/collegeDefaultLogo.svg";
import removeIcon from "../../../../../public/icons/removeState.svg";
import arrowRightIcon from "../../../../../public/icons/collegeCardArrow.svg";
import infoIcon from "../../../../../public/icons/infoIcon.svg";
import lastDateArrow from "../../../../../public/icons/lastDateArrow.svg";
import lastDateArrow2 from "../../../../../public/icons/lastDateArrow2.svg";
import { Data, Application } from "@/types/application";
import removeApplicationArrow from "../../../../../public/icons/removeApplicationArrow.svg";


const Cart = ({ onRemove, applicationsData }: { onRemove: (applicationId: number) => void, applicationsData: Data  }) => {

  if (!applicationsData || !applicationsData.applications) {
    return <div>No applications found</div>;
  }

  return (
    <>
    <div id={styles.cartWrapper}>
      {applicationsData.applications.map((application: Application) => (
      <div className={`${styles.cartDiv} ${application.status === "2" ? styles.removed : ""}`} key={application.id}>
        <div className={styles.imageWrapper}>
          <Image src={defaultImage} alt="course image" width={32} height={32} />
          <span onClick={() => onRemove(application.id)}>
            <Image src={removeIcon} alt="course image" width={20} height={20} />
            {application.status === "2" && (
              <span className={styles.removed}>
                Removed
                <Image src={removeApplicationArrow} alt="course image" width={16} height={16} />
              </span>
            )}
          </span>
        </div>
        <div className={styles.collegeNameAndFee}>
          <p>
            {application.institute.name}, <br /> 
            {application.institute.city_name.name}
          </p>
          <span>
            ₹<del>{application.institute_course_summary.total_amount}</del> ₹{application.final_amount}
          </span>
        </div>
        <span className={styles.choosedProgram}>
          {application.institute_program.institute_course_name}
          <Image
            src={arrowRightIcon}
            alt="course image"
            width={20}
            height={20}
          />
        </span>
        {application.institute_course_summary.last_date_to_apply && (
        <span className={styles.lastDateToApply}>
          <Image
            src={lastDateArrow}
            className={styles.lastDateArrow}
            alt="course image"
            width={12}
            height={10}
          />{" "}
          <Image src={infoIcon} alt="course image" width={16} height={16} />
          Last date to apply in this College is Tomorrow.
        </span>
        )}
        {application.status === "2" && (
          <span className={styles.lastDateToApply}>
          <Image
            src={lastDateArrow2}
            className={styles.lastDateArrow}
            alt="course image"
            width={12}
            height={10}
          />{" "}
          <Image src={infoIcon} alt="course image" width={16} height={16} />
          Application deadline for this college has passed.
        </span>
        )}
      </div>
      ))}
    </div>
    </>
  );
};

export default Cart;