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
import { removeApplication } from "@/api/services/removeApplication";



const ApplicationCart = () => {
  const { data: session, status} = useSession();
  const { applicationsData, refetch } = useApplications(session?.accessToken || "");

console.log(`applicationsData`, applicationsData)

const handleRemoveApplication = async (applicationId: number) => {
  try {
    console.log('Removing application:', applicationId); // Debug log
    const response = await removeApplication(applicationId, session?.accessToken || "");
    console.log('Remove response:', response); // Debug log
    
    // Wait for the refetch to complete
    await refetch();
    console.log('Data after refetch:', applicationsData); // Debug log
  } catch (error) {
    console.error('Error removing application:', error);
  }
};  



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
      <div className={styles.scrollableContainer}>
      <div id={styles.applicationCartWrapper}>
      {applicationsData && <Cart onRemove={handleRemoveApplication} applicationsData={applicationsData} />}
     </div>
     <Coupon />
     {applicationsData && <Summary applicationsData={applicationsData} />}
     </div>

     <div className={styles.previewCartButton}>
      <Link href="/application-cart/preview">Preview my Application <Image src={arrowRightIcon} alt="arrow right" width={20} height={20} /></Link>
     </div>
    </>
  );
};

export default ApplicationCart;