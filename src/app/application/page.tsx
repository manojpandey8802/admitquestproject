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
import { useState, useEffect, useRef } from "react";
import ContactUs from "@/components/Contact/ContactUs";
import Summary from "./components/summary/Summary";
import { Application } from "@/types/application";
import HowthisWork from "@/components/howThisWork/HowthisWork";
import howitworkIcon from "../../../public/icons/howitworkIcon.svg";
import NoApplicationState from "./components/noApplicationState/noApplicationState";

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
  const [showLastRemovedState, setShowLastRemovedState] = useState(false);
  const [lastRemovedApplication, setLastRemovedApplication] = useState<Application | null>(null);
  const previousApplicationsCount = useRef<number>(0);
  const isInitialLoad = useRef<boolean>(true);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  // Track applications count changes
  useEffect(() => {
    if (applicationsData?.applications) {
      const currentCount = applicationsData.applications.length;
      
      // Skip the initial load
      if (isInitialLoad.current) {
        previousApplicationsCount.current = currentCount;
        isInitialLoad.current = false;
        return;
      }

      // Check if the last application was removed
      if (previousApplicationsCount.current > 0 && currentCount === 0) {
        setShowLastRemovedState(true);
      } else if (currentCount > 0) {
        setShowLastRemovedState(false);
        setLastRemovedApplication(null);
      }

      previousApplicationsCount.current = currentCount;
    }
  }, [applicationsData?.applications]);

  const handleRemoveApplication = async (applicationId: number) => {
    if (session?.accessToken) {
      try {
        // Store the application being removed for potential restoration
        const applicationToRemove = applicationsData?.applications.find(
          (app: Application) => app.id === applicationId
        );
        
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

        // If this was the last application, store it for restoration
        if (applicationsData?.applications.length === 1) {
          setLastRemovedApplication(applicationToRemove || null);
        }
      } catch (error) {
        refetch();
        console.error("Error removing application:", error);
      }
    }
  };

  const handleRestoreApplication = async () => {
    if (lastRemovedApplication && session?.accessToken) {
      try {
        // Here you would need to implement the API call to restore the application
        // For now, I'll show a placeholder implementation
        console.log("Restoring application:", lastRemovedApplication);
        
        // You'll need to create an API service to restore the application
        // await restoreApplication(lastRemovedApplication.id, session.accessToken);
        
        // For now, just refetch to get the latest data
        await refetch();
        setShowLastRemovedState(false);
        setLastRemovedApplication(null);
        
        // Show success toaster
        setShowToaster(true);
      } catch (error) {
        console.error("Error restoring application:", error);
      }
    }
  };

  const handleUpdateCoupon = async () => {
    await refetch();
  };

  const handleProgramUpdate = async () => {
    await refetch();
  };

  // Determine which state to show
  const shouldShowLastRemovedState = showLastRemovedState;
  const hasApplications = applicationsData?.applications && applicationsData.applications.length > 0;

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
      
      {hasApplications ? (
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
      ) : shouldShowLastRemovedState ? (
        <NoApplicationState 
          showLastRemovedState={true}
          onRestore={handleRestoreApplication}
        />
      ) : (
        <NoApplicationState 
          showLastRemovedState={false}
          onRestore={handleRestoreApplication}
        />
      )}
      
      <Toaster
        showToaster={showToaster}
        onClose={() => setShowToaster(false)}
        image={greenCheck}
        text={lastRemovedApplication ? "College Restored" : "College Removed"}
        spanText={lastRemovedApplication 
          ? "You've successfully restored the college to your application form." 
          : "You've just removed a college from your application form."
        }
      />

      <ContactUs
        isOpen={isContactUsOpen}
        onClose={() => setIsContactUsOpen(false)}
      />
    </>
  );
};

export default ApplicationCart;
