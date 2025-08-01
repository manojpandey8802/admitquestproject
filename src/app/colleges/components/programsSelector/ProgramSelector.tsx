import styles from "./programSelector.module.scss";
import Image from "next/image";
import closeButtonIcon from "../../../../../public/icons/closeButton.svg";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import applicationSubmitted from "../../../../../public/images/applicationSubmitted.json";
import { createCart } from "@/api/services/createCart";
import { addPackage } from "@/api/services/package";
import { useSession } from "next-auth/react";
import { useApplications } from "@/hooks/useApplications";
import { updateInstituteProgram } from "@/api/services/updateInstituteProgram";
import Link from "next/link";
import CollegeLogo from "@/components/LogoErrorHandle";
import SignupOtpModal from "../../../../components/AuthForm/SignupOtpModal";

interface ProgramSelectorProps {
  isOpen: boolean;
  onClose: (success?: boolean, selectedPrograms?: number[]) => void;
  selectedCourse: string | number;
  courses: {
    count: number;
    list: Array<{
      program_id: number;
      institute_program_id: number;
      name: string;
      institute_course_name: string;
      id: number;
    }>;
  };
  instituteLogo: string;
  instituteName: string;
  instituteCity: string;
  instituteState: string;
  instituteCourseSummaryId: number;
  courseName: string;
  savedMoney: number | null;
  buttonType: "addApplication" | "updateProgram";
  applicationId: number | null;
  instituteProgramIds: number[] | null;
  onProgramUpdate: () => void;
  customHeader?: string;
  packageName?: string | null;
  packageId?: number;
  customButtonText?: string;
  isPackageFlow?: boolean;
  selectedPrograms?: number[];
  setSelectedPrograms?: React.Dispatch<React.SetStateAction<number[]>>;
  isFromProfile?: boolean;
}

const ProgramSelector = ({
  isOpen,
  onClose,
  courses,
  instituteLogo,
  instituteName,
  courseName,
  instituteCity,
  instituteState,
  instituteCourseSummaryId,
  savedMoney,
  buttonType,
  applicationId,  
  instituteProgramIds,
  onProgramUpdate,
  customHeader,
  packageName,
  packageId,
  customButtonText,
  isPackageFlow = false,
  selectedPrograms: controlledSelectedPrograms,
  setSelectedPrograms: setControlledSelectedPrograms,
  isFromProfile,
}: ProgramSelectorProps) => {
  const [internalSelectedPrograms, internalSetSelectedPrograms] = useState<number[]>(instituteProgramIds || []);
  const selectedPrograms = controlledSelectedPrograms !== undefined ? controlledSelectedPrograms : internalSelectedPrograms;
  const setSelectedPrograms = setControlledSelectedPrograms !== undefined ? setControlledSelectedPrograms : internalSetSelectedPrograms;
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const { data: session } = useSession();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { status } = useSession();
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const { refetch } = useApplications(session?.accessToken || "");

  // Prevent body scroll when modal is open (desktop only)
  useEffect(() => {
    // Check if we're on desktop (screen width > 768px)
    const isDesktop = typeof window !== 'undefined' && window.innerWidth > 768;
    const border = document.getElementById("desktopModeBorder");
    
    if (isDesktop && border) {
      if (isOpen) {
        border.scrollTo({ top: 0});
        border.style.overflow = 'hidden';
      } else {
        border.scrollTo({ top: 0});
        border.style.overflow = 'auto';
      }
    }

    // Cleanup function to restore scroll when component unmounts (desktop only)
    return () => {
      if (isDesktop && border) {
        border.style.overflow = 'auto';
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

    const handleProgramSelect = (programId: number) => {
      setSelectedPrograms((prev: number[]) => {
        let updated: number[];

        if (prev.includes(programId)) {
          updated = prev.filter(id => id !== programId);
        } else {
          updated = [...prev, programId];
        }
        localStorage.setItem('programSelectionData', JSON.stringify({
          instituteCourseSummaryId,
          selectedProgramIds: updated
        }));
        
        return updated;
      });
    };


  const handleUpdateInstituteProgram = async () => {
  
    if (selectedPrograms.length > 0 && session?.accessToken && applicationId !== null) {
      try {
        const response = await updateInstituteProgram(applicationId, selectedPrograms, session.accessToken);
        if (response) {
          refetch();
          onClose(true);
          onProgramUpdate();
        }
      } catch (error) {
        console.error('Error updating institute program:', error);
      }
    }
  };

  const handleConfirm = async () => {
    if (isPackageFlow) {
      // Do not call createCart in package flow, parent will handle it
      return;
    }
    if (selectedPrograms.length > 0 && session?.accessToken) {
      try {
        const response = await createCart(instituteCourseSummaryId, selectedPrograms, session.accessToken);
        if (packageId !== undefined) {
          await addPackage(packageId, session.accessToken);
        }
        if (response) {
          localStorage.setItem('totalSavedMoney', JSON.stringify(response.data.cart.total_discount_amount));
          setShowSuccessModal(true);
          refetch();
          setTimeout(() => {
            setShowSuccessModal(false);
            onClose(true);
          }, 3000);
        }
      } catch (error) {
        console.error('Error creating cart:', error);
      }
    }
  };

  // For package flow, pass selected programs to parent on close
  const handleClose = () => {
    if (isPackageFlow) {
      onClose(false, selectedPrograms);
    } else {
      onClose(false);
    }
  };

  // For package flow, pass selected programs to parent on confirm
  const handleConfirmPackage = async () => {
    // Only notify parent, do not call createCart here in package flow
    onClose(true, selectedPrograms);
  };

  return (
    <>
      <div id={styles.courseProgramWrapper} className={`${isFromProfile ? styles.programWrapperClass : ''}`}>
        <div className={styles.modalDiv}>
          <button className={styles.closeModalButton} onClick={handleClose}>
            <Image src={closeButtonIcon} alt="close" width={20} height={20} />
          </button>

          {/* Custom header for package flow */}
          {isPackageFlow && customHeader ? (
            <>
            <p className={styles.packageNameText}>{packageName}</p>
            <div className={styles.collegeNameLocation}>
              <CollegeLogo
                logo={instituteLogo}
                name={instituteName}
                width={64}
                height={64}
              />
              <div>
                <p>{customHeader}</p>
                <span>
                  {instituteCity}, {instituteState}
                </span>
              </div>
            </div>
            </>
          ) : (
            <div className={styles.collegeNameLocation}>
              <CollegeLogo
                logo={instituteLogo}
                name={instituteName}
                width={64}
                height={64}
              />
              <div>
                <p>{instituteName}</p>
                <span>
                  {instituteCity}, {instituteState}
                </span>
              </div>
            </div>
          )}

          <div className={styles.programAndCourseWrap}>
            <div className={styles.choosenCourseNameWrapper}>
              <div className={styles.choosenCourseName}>
                <p>Applying for Course</p>
                <span>
                  {courseName}
                </span>
              </div>
            </div>

            <h3>Select Programs</h3>

            <div className={styles.programsList}>
              {courses.list.map((course, index) => (
                <div className={styles.programItem} key={index}>
                  <label htmlFor={`programName-${index}`}>{course.name || course.institute_course_name}</label>
                  <input
                    type="checkbox"
                    name="programName"
                    id={`programName-${index}`}
                    value={
                      isPackageFlow
                        ? course.id
                        : buttonType === "addApplication"
                        ? course.institute_program_id
                        : course.id
                    }
                    onChange={() =>
                      handleProgramSelect(
                        isPackageFlow
                          ? course.id
                          : buttonType === "addApplication"
                          ? course.institute_program_id
                          : course.id
                      )
                    }
                    checked={
                      selectedPrograms.includes(
                        isPackageFlow
                          ? course.id
                          : buttonType === "addApplication"
                          ? course.institute_program_id
                          : course.id
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </div>

         <div className={styles.nextButtonWrapper}>
          {buttonType === "addApplication" ? (
            <button 
              className={styles.nextButton}
              disabled={selectedPrograms.length === 0}
              onClick={() => {
                if (isPackageFlow) {
                  handleConfirmPackage();   
                  return;
                }
                if (status !== "authenticated") {
                  handleOpenModal(); 
                  return;
                }
                handleConfirm(); 
              }}
            >
              <p>{customButtonText ? customButtonText : "Choose and Confirm"}</p>
            </button>
          ) : (
            <button 
              className={styles.nextButton}
              disabled={selectedPrograms.length === 0}
              onClick={() => {
                if (status !== "authenticated") {
                  handleOpenModal(); // Show login modal
                  return;
                }
                handleUpdateInstituteProgram(); // Proceed if authenticated
              }}
            >
              <p>{customButtonText ? customButtonText : "Update my program"}</p>
            </button>
          )}
        </div>

        </div>
      </div>
      <div
        className={`${styles.fadeLayer} ${styles.collegeDetailsModalFadeLayer}`}
      ></div>

        {isModalOpen && (
        <SignupOtpModal
          mobile=""
          step={1}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}

      {/* Show success modal in package flow as well */}
      {showSuccessModal && (
        <div id={styles.programSucessModal}>
          <div className={styles.modalDiv}>
            <DynamicLottie animationData={applicationSubmitted} loop={false} />
            <p>Added to Application Form</p>
            <span>
              Congratulations! You just saved ₹{savedMoney} in <b>{instituteName}</b>{" "}
              application form.
            </span>
          </div>
        </div>
      )}
      {!isPackageFlow && (
        <Link href="/application" className={styles.applicationLink}>View Application</Link>
      )}
    </>
  );
};

export default ProgramSelector;
