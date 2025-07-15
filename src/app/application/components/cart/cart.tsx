import styles from "../../applicationCart.module.scss";
import Image from "next/image";
import removeIcon from "../../../../../public/icons/removeState.svg";
import arrowRightIcon from "../../../../../public/icons/collegeCardArrow.svg";
import infoIcon from "../../../../../public/icons/infoIcon.svg";
import lastDateArrow from "../../../../../public/icons/lastDateArrow.svg";
import lastDateArrow2 from "../../../../../public/icons/lastDateArrow2.svg";
import { Data, Application } from "@/types/application";
import removeApplicationArrow from "../../../../../public/icons/removeApplicationArrow.svg";
import { getInstituteProgram } from "@/api/services/getInstituteProgram";
import ProgramSelector from "@/app/colleges/components/programsSelector/ProgramSelector";
import { useState } from "react";
import Toaster from "@/components/toaster/Toaster";
import greenCheck from "../../../../../public/icons/greenCheck.svg";
import CollegeLogo from "@/components/LogoErrorHandle";
import AddonPackage from "../addonpackage/addonpackage";

interface ProgramData {
  count: number;
  list: Array<{
    program_id: number;
    institute_program_id: number;
    name: string;
    institute_course_name: string;
    id: number;
  }>;
}

const Cart = ({ onRemove, applicationsData, onProgramUpdate }: { onRemove: (applicationId: number) => void, applicationsData: Data, onProgramUpdate: () => void }) => {

  const [institutePrograms, setInstitutePrograms] = useState<ProgramData>({ count: 0, list: [] });
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [showToaster, setShowToaster] = useState<boolean>(false);
  
  const fetchInstitutePrograms = async (instituteId: number, courseId: number) => {
    try {
      const response = await getInstituteProgram(instituteId, courseId);
      setInstitutePrograms({
        count: response.data.length || 0,
        list: response.data
      });
    } catch (error) {
      console.error('Error fetching institute programs:', error);
    }
  };

  const handleProgramClick = async (application: Application) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
    await fetchInstitutePrograms(application.institute.id, application.course.id);
  };

  const handleCloseModal = (success?: boolean) => {
    setIsModalOpen(false);
    if (success) {
      setShowToaster(true);
    }
  };

  if (!applicationsData || !applicationsData.applications) {
    return <div>No applications found</div>;
  }

  return (
    <>
    <div id={styles.cartWrapper}>
      {applicationsData.applications.map((application: Application) => (
      <div className={`${styles.cartDiv} ${application.status === "2" ? styles.removed : ""}`} key={application.id}>
        <div className={styles.imageWrapper}>
          <CollegeLogo
            logo={application.institute.logo}
            name={application.institute.name}
            width={32}
            height={32}
          />
          <span onClick={() => onRemove(application.id)}>
            <Image src={removeIcon} alt="course image" width={20} height={20} />
            {application.status === "2" && (
              <span className={styles.removed}>
                Removed
                <Image src={removeApplicationArrow} alt="course image" width={16} height={16} />
              </span>
            )}
          </span>
        </div>
        <div className={styles.collegeNameAndFee}>
          <p>
            {application.institute.name}, <br /> 
            {application.institute.city_name.name}
          </p>
          <span>
            ₹<del>{application.institute_course_summary.total_amount}</del> <br /> ₹{application.final_amount}
          </span>
        </div>
        <span className={styles.choosedProgram}>
          {application.institutePrograms.map((program) => (
            <p key={program.id}>{program.institute_course_name}</p>
          ))}
        </span>
        <p onClick={() => handleProgramClick(application)} className={styles.viewSelection}>View selection or Modify 
        <Image
            src={arrowRightIcon}
            alt="course image"
            width={20}
            height={20}
          />
        </p>

        <AddonPackage application={application} />
        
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
          Last date to apply in this College is {new Date(application.institute_course_summary.last_date_to_apply).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}.
        </span>
        )}
        {application.status === "2" && (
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
        )}
      </div>
      
      ))}
    </div>
   
    {isModalOpen && selectedApplication && (
      <ProgramSelector 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        selectedCourse={selectedApplication.course.short_name} 
        courses={institutePrograms} 
        instituteLogo={selectedApplication.institute.logo}
        instituteName={selectedApplication.institute.name} 
        instituteCity={selectedApplication.institute.city_name.name} 
        instituteState={selectedApplication.institute.state_name.name} 
        instituteCourseSummaryId={selectedApplication.institute_course_summary.id} 
        courseName={selectedApplication?.course.short_name}
        savedMoney={null}
        buttonType="updateProgram"
        applicationId={selectedApplication.id}
        instituteProgramIds={selectedApplication.institutePrograms.map((program) => program.id)}
        onProgramUpdate={onProgramUpdate}
      />
    )}

    <Toaster
      showToaster={showToaster}
      image={greenCheck}
      text={`Program Updated`}
      spanText={`You've successfully updated the preferred program for the college.`}
      onClose={() => setShowToaster(false)}
    />
    </> 
  );
};

export default Cart;