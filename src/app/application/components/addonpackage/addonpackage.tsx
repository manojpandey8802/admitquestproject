import styles from "../../applicationCart.module.scss";
import Image from "next/image";
import arrowgray from "../../../../../public/icons/arrowgray.svg";
import addOnpackage from "../../../../../public/icons/addOnpackage.svg";
import addApplicationSVG from "../../../../../public/icons/addApplication.svg";
import { Application } from "@/types/application";
import CollegeLogo from "@/components/LogoErrorHandle";
import { useState } from "react";
import ProgramSelector from "@/app/colleges/components/programsSelector/ProgramSelector";
import { getInstituteProgram } from "@/api/services/getInstituteProgram";
import dynamic from "next/dynamic";
import applicationSubmitted from "../../../../../public/images/applicationSubmitted.json";
import { createCart } from "@/api/services/createCart";
import { addPackage } from "@/api/services/package";
import { useSession } from "next-auth/react";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import Toaster from "@/components/toaster/Toaster";
import errorIcon from "../../../../../public/icons/warningIcon.svg";



// Define the type for courses data

type CoursesData = {
  count: number;
  list: Array<{
    program_id: number;
    institute_program_id: number;
    name: string;
    institute_course_name: string;
    id: number;
  }>;
};


export default function AddonPackage({ application, onPackageAdded }: { application: Application, onPackageAdded?: () => void }) {
  // State for modal and package/college selection
  const [isProgramSelectorOpen, setIsProgramSelectorOpen] = useState(false);
  const [selectedPackageIdx, setSelectedPackageIdx] = useState<number | null>(null);
  const [currentCollegeIdx, setCurrentCollegeIdx] = useState<number>(0);
  const [programsData, setProgramsData] = useState<CoursesData>({ count: 0, list: [] });
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedPrograms, setSelectedPrograms] = useState<number[]>([]);
  const [savedMoney, setSavedMoney] = useState<number | null>(null);
  const [allSelectedPrograms, setAllSelectedPrograms] = useState<{institute_course_summary_id: number, selectedPrograms: number[]}[]>([]);
  const { data: session } = useSession();
    // Toaster state
  const [showToaster, setShowToaster] = useState(false);
  const [toasterMsg, setToasterMsg] = useState("");
 

  console.log("application", application);


  // Helper to fetch programs for a college
  const fetchProgramsForCollege = async (collegeId: number, courseId: number) => {
    try {
      const response = await getInstituteProgram(collegeId, courseId);
      setProgramsData({
        count: response.data.length || 0,
        list: response.data
      });
    } catch (error) {
      console.error(error)
      setProgramsData({ count: 0, list: [] });
    }
  };

  // When user clicks "Add this Package"
  const handleAddPackage = async (pkgIdx: number) => {
    setSelectedPackageIdx(pkgIdx);
    setCurrentCollegeIdx(0);
    setSelectedPrograms([]);
    setSavedMoney(null);
    setAllSelectedPrograms([]);
    const pkg = application.packages[pkgIdx];
    const college = pkg.other_institutes[0];
    await fetchProgramsForCollege(college.id, application.course.id);
    setIsProgramSelectorOpen(true);
  };

  // When user selects programs for a college and clicks Next/Done
  const handleProgramSelectorClose = async (success?: boolean, selectedProgramsForCollege?: number[]) => {

    if (!success) {
      setIsProgramSelectorOpen(false);
      setSelectedPackageIdx(null);
      setCurrentCollegeIdx(0);
      setAllSelectedPrograms([]);
      return;
    }
    // Save selected programs for this college
    if (selectedPackageIdx !== null && selectedProgramsForCollege) {
      const pkg = application.packages[selectedPackageIdx];
      // Use currentCollegeIdx to get the current college
      const currentCollege = pkg.other_institutes[currentCollegeIdx];
      // Build array of { institute_id, course_id } for the current college only
      const instituteCourseArr = [{
        institute_id: currentCollege.id,
        course_id: currentCollege.institute_course_summary[0].course_id
      }];

      // Get addedColleges from localStorage and parse it
      let addedColleges: Array<{ instituteId: number; courseId: number }> = [];
      try {
        const stored = localStorage.getItem("addedColleges");
        if (stored) {
          addedColleges = JSON.parse(stored);
        }
      } catch (e) {
        console.error("Error parsing addedColleges from localStorage:", e);
      }

      // Check for any match
      const hasDuplicate = instituteCourseArr.some(ic =>
        addedColleges.some(
          ac => ac.instituteId === ic.institute_id && ac.courseId === ic.course_id
        )
      );
      if (hasDuplicate) {
        setShowToaster(true);
        setToasterMsg("One of the colleges in this package is already included in your application. Please remove it from your list to proceed.");
        return;
      }

      // const currentCollege = pkg.other_institutes[currentCollegeIdx];
      console.log("currentCollege", currentCollege);
      console.log("instituteCourseArr", instituteCourseArr);

      setAllSelectedPrograms(prev => [
        ...prev,
        {
          institute_course_summary_id: currentCollege.institute_course_summary[0]?.id,
          selectedPrograms: selectedProgramsForCollege
        }
      ]);
    }
    // Move to next college or show success and call createCart for all
    const pkg = selectedPackageIdx !== null ? application.packages[selectedPackageIdx] : null;
    if (pkg && currentCollegeIdx < pkg.other_institutes.length - 1) {
      const nextCollege = pkg.other_institutes[currentCollegeIdx + 1];
      setCurrentCollegeIdx(currentCollegeIdx + 1);
      setSelectedPrograms([]);
      await fetchProgramsForCollege(nextCollege.id, pkg.course_id);
      // Modal stays open, just updates content
    } else if (pkg) {
      // On Done: Call createCart for all colleges in the package
      try {
        if (session && session.accessToken) {
          // Add the last selection if not already added
          let allPrograms = allSelectedPrograms;
          if (selectedProgramsForCollege) {
            const lastCollege = pkg.other_institutes[currentCollegeIdx];
            const lastId = lastCollege.institute_course_summary[0]?.id;
            allPrograms = [
              ...allSelectedPrograms,
              {
                institute_course_summary_id: lastId,
                selectedPrograms: selectedProgramsForCollege
              }
            ];
          }
          // Call createCart for each college with selected programs
          for (const item of allPrograms) {
            if (item.selectedPrograms.length > 0 && item.institute_course_summary_id) {
              await createCart(item.institute_course_summary_id, item.selectedPrograms, session.accessToken);
            }
          }
          // After all createCart calls, call addPackage
          if (selectedPackageIdx !== null) {
            await addPackage(application.packages[selectedPackageIdx].id, session.accessToken);
          }
        }
        // Call the callback to update the cart immediately
        if (onPackageAdded) onPackageAdded();
        setIsProgramSelectorOpen(false);
        setShowSuccessModal(true);
        setTimeout(() => setShowSuccessModal(false), 3000);
        setSelectedPackageIdx(null);
        setCurrentCollegeIdx(0);
        setAllSelectedPrograms([]);
      } catch (error) {
        console.log(error);
        setIsProgramSelectorOpen(false);
        setSelectedPackageIdx(null);
        setCurrentCollegeIdx(0);
        setAllSelectedPrograms([]);
      }
    }
  };

  // Modal header and button text logic
  const getModalHeader = () => {
    if (selectedPackageIdx === null) return "";
    const pkg = application.packages[selectedPackageIdx];
    const idx = currentCollegeIdx + 1;
    return `${pkg.other_institutes[currentCollegeIdx].name} (${idx}/${pkg.other_institutes.length})`;
  };
  const getButtonText = () => {
    if (selectedPackageIdx === null) return "Next";
    const pkg = application.packages[selectedPackageIdx];
    return currentCollegeIdx === pkg.other_institutes.length - 1 ? "Done" : "Next";
  };

  return (
    <>
    {application.packages && application.packages.length > 0 && 
      <div id={styles.addonPackageWrapper}>
        <Image
          src={arrowgray}
          alt="arrowgray"
          width={16}
          height={16}
          className={styles.arrowImage}
        />
        <div className={styles.addonPackageHeader}>
          <Image src={addOnpackage} alt="info" width={24} height={24} />
          <div className={styles.addOnInfo}>
            <h3>Add-on Packages</h3>
            <p>
              Apply to additional colleges and increase your chances of getting
              admitted.
            </p>
          </div>
        </div>

        <div className={styles.addonPackageBody}>
          {application.packages && application.packages.length > 0 ? (
            application.packages.map((pkg, idx) => (
              <div className={styles.addonPackageItem} key={idx}>
                <p className={styles.addonPackageItemTitle}>
                  <span>Pay just ₹{pkg.extraValue} extra for</span> <span>({idx + 1}/{application.packages.length})</span>
                </p>
                <div className={styles.collegeListingParent}>
                {pkg.other_institutes.map((inst, i) => (
                  <div className={styles.collegeListingDiv} key={i}>
                    <div className={styles.collegeDetails}>
                      <CollegeLogo 
                        logo={inst.logo}
                        name={inst.name}
                      />
                      <div>
                        <h3 className={styles.collegeName}>{inst.name}</h3>
                        <p className={styles.collegeLocation}>{inst.city_name}</p>
                        <div className={styles.collegeRatingandNirf}>
                    {inst.google_rating !== null && (
                      <span>
                        <b>{inst.google_rating}</b>/5
                        <Image
                          src="/icons/googleIcon.svg"
                          alt=""
                          width={14}
                          height={14}
                        />
                      </span>
                    )}

                    {inst.institute_ranking !== null &&
                      inst.institute_ranking.length > 0 && (
                        <span>
                          <b>#{inst.institute_ranking[0].rank}</b>&nbsp;
                          {inst.institute_ranking[0].ranking_body}
                        </span>
                      )}
                  </div>
                      </div>
                    </div>
                  </div>
                ))}
                </div>
                <button onClick={() => handleAddPackage(idx)}>
                  <Image src={addApplicationSVG} alt="" width={16} height={16} />
                  Add this Package
                </button>
              </div>
            ))
          ) : (
            <div>No add-on packages available.</div>
          )}
        </div>
      </div>
    }

    {/* ProgramSelector Modal for Add-on Package */}
    {isProgramSelectorOpen && selectedPackageIdx !== null && (
      <ProgramSelector
        isOpen={isProgramSelectorOpen}
        onClose={(success?: boolean, selectedProgramsForCollege?: number[]) => handleProgramSelectorClose(success, selectedProgramsForCollege)}
        selectedCourse={application.packages[selectedPackageIdx].course_id}
        courses={programsData}
        instituteLogo={application.packages[selectedPackageIdx].other_institutes[currentCollegeIdx].logo}
        instituteName={application.packages[selectedPackageIdx].other_institutes[currentCollegeIdx].name}
        instituteCity={application.packages[selectedPackageIdx].other_institutes[currentCollegeIdx].city_name}
        instituteState={application.packages[selectedPackageIdx].other_institutes[currentCollegeIdx].state_name}
        instituteCourseSummaryId={application.packages[selectedPackageIdx].other_institutes[currentCollegeIdx].institute_course_summary[0]?.id
        }
        courseName={application.course.display_name}
        savedMoney={savedMoney}
        buttonType="addApplication"
        applicationId={null}
        instituteProgramIds={[]}
        onProgramUpdate={() => {}}
        customHeader={getModalHeader()}
        packageName={application.packages[selectedPackageIdx].name}
        customButtonText={getButtonText()}
        isPackageFlow={true}
        packageId={application.packages[selectedPackageIdx].id}
        selectedPrograms={selectedPrograms}
        setSelectedPrograms={setSelectedPrograms}
      />
    )}

    {/* Success Modal after all colleges in package are done */}
    {showSuccessModal && (
      <div id={styles.programSucessModal}>
        <div className={styles.modalDiv}>
          <DynamicLottie animationData={applicationSubmitted} loop={false} />
          <p>Added to Application Form</p>
          <span>
            Congratulations! You just saved in <b>your selected colleges</b> application forms.
          </span>
        </div>
      </div>
    )}

    {showToaster && (
        <Toaster
          showToaster={showToaster}
          image={errorIcon}
          text="Error"
          spanText={toasterMsg}
          duration={3000}
          onClose={() => setShowToaster(false)}
        />
      )}
    </>
  );
}
