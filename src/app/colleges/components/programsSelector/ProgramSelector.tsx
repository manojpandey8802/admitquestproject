import styles from "./programSelector.module.scss";
import Image from "next/image";
import closeButtonIcon from "../../../../../public/icons/closeButton.svg";
import collegeTempLogo from "../../../../../public/images/collegeTempLogo.png";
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
  instituteProgramId: number | null;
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
  instituteProgramId,
  onProgramUpdate,
}: ProgramSelectorProps) => {
  const [selectedProgram, setSelectedProgram] = useState<number | null>(instituteProgramId);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const { data: session } = useSession();
  const { refetch } = useApplications(session?.accessToken || "");

  if (!isOpen) return null;

  const handleProgramSelect = (programId: number) => {
    setSelectedProgram(programId);
  };

  const handleUpdateInstituteProgram = async () => {
    if (selectedProgram && session?.accessToken && applicationId !== null) {
      try {
        const response = await updateInstituteProgram(applicationId, selectedProgram, session.accessToken);
        if (response) {
          // window.location.reload();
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
    if (selectedProgram && session?.accessToken) {
      try {
        const response = await createCart(instituteCourseSummaryId, selectedProgram, session.accessToken);
        if (response) {
          localStorage.setItem('totalSavedMoney', JSON.stringify(response.data.cart.total_discount_amount));
          setShowSuccessModal(true);
          refetch();
          // Auto close after 3 seconds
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
            <Image
              src={instituteLogo || collegeTempLogo}
              alt="college"
              width={64}
              height={64}
              priority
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
                <div className={styles.programItem} key={index}>
                  <label htmlFor={`programName-${index}`}>{course.name || course.institute_course_name}</label>
                  <input
                    type="radio"
                    name="programName"
                    id={`programName-${index}`}
                    value={ buttonType === "addApplication" ? course.institute_program_id : course.id }
                    onChange={() => handleProgramSelect(course.institute_program_id || course.id)}
                    checked={(buttonType === "addApplication" ? course.institute_program_id : course.id) === selectedProgram}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.nextButtonWrapper}>
            {buttonType === "addApplication" ? (
              <button 
                className={styles.nextButton}
                disabled={selectedProgram === null}
                onClick={handleConfirm}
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
                disabled={selectedProgram === null}
                onClick={handleUpdateInstituteProgram}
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
