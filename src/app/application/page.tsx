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
import BackButton from "../../components/BackButton/BackButton";
import { useAddedColleges } from "@/context/AddedCollegesContext";


const ApplicationCart = () => {
  const { data: session} = useSession();
  const { applicationsData, refetch } = useApplications(session?.accessToken || "");
  const { addedColleges } = useAddedColleges();


const handleRemoveApplication = async (applicationId: number) => {
  try {
    const response = await removeApplication(applicationId, session?.accessToken || "");
    console.log(`response`, response)
    await refetch();
  } catch (error) {
    console.error('Error removing application:', error);
  }
};  

  return (
    <>
      <div className={styles.topHeader}>
        <div className={styles.applicationCartHeader}>
          <BackButton />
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
      {addedColleges && addedColleges.length > 0 ? (
        <>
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
     ) : (
      <div className={styles.noApplications}>No applications found</div>
     )}
    </>
  );
};

export default ApplicationCart;