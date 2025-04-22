"use client";
import Link from "next/link";
import Image from "next/image";
import styles from "./applicationCart.module.scss";
import helpIcon from "../../../public/images/helpImage.svg";
import Cart from "./components/cart/cart";
import Coupon from "./components/coupon/Coupon";
import arrowRightIcon from "../../../public/icons/collegeCardArrow.svg";
import { useApplications } from "@/hooks/useApplications";
import { useSession } from "next-auth/react";
import { removeApplication } from "@/api/services/removeApplication";
import BackButton from "../../components/BackButton/BackButton";
import { useAddedColleges } from "@/context/AddedCollegesContext";
import Toaster from "@/components/toaster/Toaster";
import greenCheck from "../../../public/icons/greenCheck.svg";
import { useState } from "react";
import ContactUs from "@/components/Contact/ContactUs";
import Summary from "./components/summary/Summary";

const ApplicationCart = () => {
  const { data: session } = useSession();
  const { applicationsData, refetch } = useApplications(
    session?.accessToken || ""
  );
  const { addedColleges } = useAddedColleges();
  const [showToaster, setShowToaster] = useState(false);
  const [isContactUsOpen, setIsContactUsOpen] = useState(false);

  const handleRemoveApplication = async (applicationId: number) => {
    try {
      const response = await removeApplication(
        applicationId,
        session?.accessToken || ""
      );
      console.log(`responsedssdsd`, response)
      setShowToaster(true);
      await refetch();
    } catch (error) {
      console.error("Error removing application:", error);
    }
  };

  const handleUpdateCoupon = async () => {
    await refetch();
  };

  return (
    <>
      <div className={styles.topHeader}>
        <div className={styles.applicationCartHeader}>
          <BackButton />
          <span>Application Form</span>
        </div>
          <Image
            src={helpIcon}
            alt="user Icon"
            width={58}
            height={24}
            priority
            onClick={() => setIsContactUsOpen(true)}
          />
      </div>
      {addedColleges && addedColleges.length > 0 ? (
        <>
          <div className={styles.scrollableContainer}>
            <div id={styles.applicationCartWrapper}>
              {applicationsData && (
                <Cart
                  onRemove={handleRemoveApplication}
                  applicationsData={applicationsData}
                />
              )}
            </div>
            <Coupon onUpdate={handleUpdateCoupon} />

            {applicationsData && <Summary applicationsData={applicationsData}/>}


            <div className={styles.previewCartButton}>
              <Link href="/application/preview">
                Preview my Application{" "}
                <Image
                  src={arrowRightIcon}
                  alt="arrow right"
                  width={20}
                  height={20}
                />
              </Link>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.noApplications}>No applications found</div>
      )}
      <Toaster showToaster={showToaster} onClose={() => setShowToaster(false)} image={greenCheck} text="College Removed" spanText={`You’ve just removed a college from your application form.`} />

      <ContactUs isOpen={isContactUsOpen} onClose={() => setIsContactUsOpen(false)} />  
    </>
  );
};

export default ApplicationCart;
