import styles from "../../applicationCart.module.scss";
import Image from "next/image";
import defaultImage from "../../../../../public/images/collegeDefaultLogo.svg";
import removeIcon from "../../../../../public/icons/removeState.svg";
import arrowRightIcon from "../../../../../public/icons/collegeCardArrow.svg";
import infoIcon from "../../../../../public/icons/infoIcon.svg";
import lastDateArrow from "../../../../../public/icons/lastDateArrow.svg";
import lastDateArrow2 from "../../../../../public/icons/lastDateArrow2.svg";
import { Data, Application } from "@/types/application";

const Cart = ({ applicationsData }: { applicationsData: Data }) => {
  console.log(`applicationsData`, applicationsData)
  return (
    <>
    <div id={styles.cartWrapper}>
      {applicationsData?.applications.map((application: Application) => (
      <div className={styles.cartDiv} key={application.id}>
        <div className={styles.imageWrapper}>
          <Image src={defaultImage} alt="course image" width={32} height={32} />
          <span>
            <Image src={removeIcon} alt="course image" width={20} height={20} />
          </span>
        </div>
        <div className={styles.collegeNameAndFee}>
          <p>
            {application.institute.name} <br /> 
            {application.institute.city_data.name}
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
      </div>
      ))}


      <div className={`${styles.cartDiv} ${styles.removed}`}>
        <div className={styles.imageWrapper}>
          <Image src={defaultImage} alt="course image" width={32} height={32} />
          <span>
            <Image src={removeIcon} alt="course image" width={20} height={20} />
          </span>
        </div>
        <div className={styles.collegeNameAndFee}>
          <p>
            Lovely Professional University, <br /> Punjab
          </p>
          <span>
            ₹<del>1250</del> ₹1234
          </span>
        </div>
        <span className={styles.choosedProgram}>
          BTech - Computer Science
          <Image
            src={arrowRightIcon}
            alt="course image"
            width={20}
            height={20}
          />
        </span>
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
      </div>
    </div>
    </>
  );
};

export default Cart;
