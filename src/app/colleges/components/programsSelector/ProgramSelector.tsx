import styles from "./programSelector.module.scss";
import Image from "next/image";
import closeButtonIcon from "../../../../../public/icons/closeButton.svg";
import plusIcon from "../../../../../public/icons/plusIcon.svg";
import { useState } from "react";
import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import applicationSubmitted from "../../../../../public/images/applicationSubmitted.json";
import { createCart } from "@/api/services/createCart";
import { useSession } from "next-auth/react";
import { useApplications } from "@/hooks/useApplications";
import { updateInstituteProgram } from "@/api/services/updateInstituteProgram";
import Link from "next/link";
import CollegeLogo from "@/components/LogoErrorHandle";
import SignupOtpModal from "../../../../components/AuthForm/SignupOtpModal";

interface ProgramSelectorProps {
  isOpen: boolean;
  onClose: (success?: boolean) => void;
  selectedCourse: string;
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
}: ProgramSelectorProps) => {
  const [selectedPrograms, setSelectedPrograms] = useState<number[]>(instituteProgramIds || []);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const { data: session } = useSession();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { status } = useSession();
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const { refetch } = useApplications(session?.accessToken || "");

  if (!isOpen) return null;

    const handleProgramSelect = (programId: number) => {
      setSelectedPrograms(prev => {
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
      console.log("selectedPrograms", selectedPrograms)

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
  
   
    if (selectedPrograms.length > 0 && session?.accessToken) {
      try {
        const response = await createCart(instituteCourseSummaryId, selectedPrograms, session.accessToken);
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
        onClose(false);
      }
    }
  };

  const handleClose = () => {
    onClose(false);
  };

  return (
    <>
      <div id={styles.courseProgramWrapper}>
        <div className={styles.modalDiv}>
          <button className={styles.closeModalButton} onClick={handleClose}>
            <Image src={closeButtonIcon} alt="close" width={20} height={20} />
          </button>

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

          <div className={styles.programAndCourseWrap}>
            <div className={styles.choosenCourseNameWrapper}>
              <div className={styles.choosenCourseName}>
                <p>Applying for Course</p>
                <span>
                  {courseName}
                </span>
              </div>
            </div>

            <h3>Select a Program</h3>

            <div className={styles.programsList}>
              {courses.list.map((course, index) => (
                // console.log("course", course),
                <div className={styles.programItem} key={index}>
                  <label htmlFor={`programName-${index}`}>{course.name || course.institute_course_name}</label>
                  <input
                    type="checkbox"
                    name="programName"
                    id={`programName-${index}`}
                    // value={buttonType === "addApplication" ? course.program_id : course.program_id}
                    // onChange={() => handleProgramSelect(buttonType === "addApplication" ? course.program_id : course.program_id)}
                    // checked={selectedPrograms.includes(buttonType === "addApplication" ? course.program_id : course.program_id)}

                    value={buttonType === "addApplication" ? course.institute_program_id : course.id}
                    onChange={() => handleProgramSelect(buttonType === "addApplication" ? course.institute_program_id : course.id)}
                    checked={selectedPrograms.includes(buttonType === "addApplication" ? course.institute_program_id : course.id)}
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
                if (status !== "authenticated") {
                  handleOpenModal(); 
                  return;
                }
                handleConfirm(); 
              }}
            >
              <Image
                src={plusIcon}
                alt="arrowRight"
                width={24}
                height={24}
                priority
              />
              <p>Choose and Confirm</p>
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
              <p>Update my program</p>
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
          onOtpVerified={() => {
          console.log("OTP Verified callback called");
          handleConfirm();  // Call your handleConfirm function here
        }}
        />
      )}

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
        <Link href="/application" className={styles.applicationLink}>View Application</Link>

    </>
  );
};

export default ProgramSelector;
