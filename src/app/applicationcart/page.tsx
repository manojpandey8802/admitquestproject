"use client";
import Link from "next/link";
import Image from "next/image";
import styles from "./applicationCart.module.scss";
import helpIcon from "../../../public/images/helpImage.svg";
import Cart from "./components/cart/cart";
import Coupon from "./components/coupon/Coupon";
import arrowRightIcon from "../../../public/icons/collegeCardArrow.svg";
import Summary from "./components/summary/Summary";
import { useApplications } from "@/hooks/useApplications";
import { useSession } from "next-auth/react";  



const ApplicationCart = () => {
  const { data: session, status} = useSession();
  const { applicationsData } = useApplications(session?.accessToken || "");

console.log(`applicationsData`, applicationsData)
  return (
    <>
      <div className={styles.topHeader}>
        <div className={styles.applicationCartHeader}>
          <Link href="/start-application" className="backButton">
            <Image
              src="./icons/backButton.svg"
              alt="Back to Course page"
              width={24}
              height={24}
            />
          </Link>
          <span>Application Form</span>
        </div>

        <Link className={styles.userLogin} href="/login">
          <Image
            src={helpIcon}
            alt="user Icon"
            width={58}
            height={24}
            priority
          />
        </Link>
      </div>
      <div id={styles.applicationCartWrapper}>
      {applicationsData && <Cart applicationsData={applicationsData} />}
     </div>
     <Coupon />
     {applicationsData && <Summary applicationsData={applicationsData} />}
     <div className={styles.previewCartButton}>
      <Link href="/application-cart/preview">Preview my Application <Image src={arrowRightIcon} alt="arrow right" width={20} height={20} /></Link>
     </div>
    </>
  );
};

export default ApplicationCart;
