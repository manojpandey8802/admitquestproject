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
import { Application } from "@/types/application";
import HowthisWork from "@/components/howThisWork/HowthisWork";
import howitworkIcon from "../../../public/icons/howitworkIcon.svg";

interface CartApplication {
  id: number;
  institute_id: number;
  course_id: number;
}

interface Cart {
  applications: CartApplication[];
}

const ApplicationCart = () => {
  const { addedColleges, setAddedColleges } = useAddedColleges();
  const { data: session } = useSession();
  const { applicationsData, refetch } = useApplications(
    session?.accessToken || ""
  );
  const [showToaster, setShowToaster] = useState(false);
  const [isContactUsOpen, setIsContactUsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleRemoveApplication = async (applicationId: number) => {
    if (session?.accessToken) {
      try {
        await removeApplication(applicationId, session.accessToken);
        refetch();
        setShowToaster(true);

        // Update addedColleges in context and localStorage
        const updatedColleges = addedColleges.filter(
          (app) =>
            !applicationsData?.applications.some(
              (application: Application) =>
                application.id === applicationId &&
                app.instituteId === application.institute_id &&
                app.courseId === application.course_id
            )
        );
        setAddedColleges(updatedColleges);
      } catch (error) {
        console.error("Error removing application:", error);
      }
    }
  };

  const handleUpdateCoupon = async () => {
    await refetch();
  };

  const handleProgramUpdate = async () => {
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
            <div className={styles.howItWorkContainer}>
              <p>Apply Smarter with AdmitQuest</p>
              <button
                onClick={handleOpenModal}
                className={styles.howitworksButton}
              >
                How it Works
                <Image
                  src={howitworkIcon}
                  alt="How it works"
                  width={12}
                  height={12}
                  className={styles.howitworkIcon}
                />
              </button>
              <HowthisWork isOpen={isModalOpen} onClose={handleCloseModal} />
            </div>
            <div id={styles.applicationCartWrapper}>
              {applicationsData && (
                <Cart
                  onRemove={handleRemoveApplication}
                  applicationsData={applicationsData}
                  onProgramUpdate={handleProgramUpdate}
                />
              )}
            </div>
            <Coupon onUpdate={handleUpdateCoupon} />

            {applicationsData && (
              <Summary applicationsData={applicationsData} />
            )}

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
      <Toaster
        showToaster={showToaster}
        onClose={() => setShowToaster(false)}
        image={greenCheck}
        text="College Removed"
        spanText={`You've just removed a college from your application form.`}
      />

      <ContactUs
        isOpen={isContactUsOpen}
        onClose={() => setIsContactUsOpen(false)}
      />
    </>
  );
};

export default ApplicationCart;
