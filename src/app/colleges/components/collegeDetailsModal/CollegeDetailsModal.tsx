import Image from "next/image";
import styles from "../collegeListing/CollegeListing.module.scss";
import addApplicationIcon from "../../../../../public/icons/addApplication.svg";
import closeButtonIcon from "../../../../../public/icons/closeButton.svg";
import { useEffect, useState } from "react";
import { getCollegeCardDetails } from "@/api/services/collegeCardDetails";
import { useCourse } from "@/context/CourseContext";
import collegeTempLogo from "../../../../../public/images/collegeTempLogo.png";
import {
  CollegeDetailsModalProps,
  collegeCardTypes,
} from "../../colleges";
import varifiedIcon from "../../../../../public/icons/varified.svg";
import moreDetailsIcon from "../../../../../public/icons/moreDetails.svg";

interface localStorageCourse {
  display_name: string;
  id: number;
  name: string;
  short_name: string;
}

const CollegeDetailsModal = ({
  instituteId,
  onClose,
}: CollegeDetailsModalProps) => {
  const [collegeCardData, setCollegeCardData] =
    useState<collegeCardTypes | null>(null);
  const [isFeatureModalOpen, setIsFeatureModalOpen] = useState(false);
  const [localStoredCourse, setLocalStoredCourse] = useState<number | null>(null);
  const course = useCourse();
  const courseID = course.selectedCourse?.id;

  // Fetch College DATA from API
  useEffect(() => {
    const fetchCollegeCardDetails = async () => {
      try {
        // First try to get from context
        if (courseID) {
          console.log("Using courseID from context:", courseID);
          setLocalStoredCourse(courseID);
        } else {
          // If not in context, try localStorage
          console.log("CourseID not in context, trying localStorage");
          const storedCourse = localStorage.getItem("selectedCourse");
          console.log("Stored course from localStorage:", storedCourse);
          
          if (storedCourse) {
            const parsedCourse = JSON.parse(storedCourse) as localStorageCourse;
            console.log("Parsed course from localStorage:", parsedCourse);
            
            if (parsedCourse && parsedCourse.id) {
              console.log("Setting localStoredCourse from localStorage:", parsedCourse.id);
              setLocalStoredCourse(parsedCourse.id);
            }
          }
        }
      } catch (error) {
        console.error("Error parsing selectedCourse from localStorage:", error);
      }
      
      // Use either courseID from context or localStoredCourse
      const effectiveCourseId = courseID || localStoredCourse;
      console.log("Effective course ID to use:", effectiveCourseId);
      
      if (!instituteId || !effectiveCourseId) {
        console.log("Missing instituteId or effectiveCourseId, cannot fetch data");
        return;
      }

      try {
        console.log("Fetching college card details with courseID:", effectiveCourseId, "and instituteId:", instituteId);
        const response = await getCollegeCardDetails(effectiveCourseId, instituteId);
        setCollegeCardData(response.data);
        console.log("College card data fetched successfully");
      } catch (error) {
        console.error("Error fetching college card details:", error);
      }
    };

    fetchCollegeCardDetails();
  }, [instituteId, courseID, localStoredCourse]);

  const handleFeatureModal = () => {
    setIsFeatureModalOpen(true);
  };

  const handleCloseFeatureModal = () => {
    setIsFeatureModalOpen(false);
  };

  if (!instituteId || !collegeCardData) return null;

  return (
    <>
      <div id={styles.collegeDetailsModalWrapper}>
        <div className={styles.collegeDetailsModalDiv}>
          <button onClick={onClose} className={styles.closeButton}>
            <Image alt="Close" src={closeButtonIcon} width={24} height={24} />
          </button>
          <div className={styles.collegeBasicDetails}>
            <Image
              alt="College Logo"
              src={collegeTempLogo}
              width={64}
              height={64}
              priority
            />
            <div className={styles.collegeNameLocation}>
              <p>{collegeCardData.name}</p>
              <span className={styles.collegeLocation}>
                {collegeCardData.city_name.name}
              </span>
            </div>
            <div className={styles.ratingAndNirf}>
              {collegeCardData.google_rating && (
                <span>
                  <Image
                    src="/icons/googleIcon.svg"
                    alt=""
                    width={14}
                    height={14}
                    priority
                  />
                  <b>{collegeCardData.google_rating}</b>/5 Google Rating
                </span>
              )}
              {collegeCardData.rankings[0] && (
                <span>
                  <b>#{collegeCardData.rankings[0].out_of}</b> &nbsp;
                  {collegeCardData.rankings[0].ranking_body} Ranking
                </span>
              )}
            </div>
          </div>

          <div className={styles.collegeFeatureDetails}>
            {collegeCardData.instituteFeatures.map((features) => (
              <span
                key={features.id}
                className={`${styles.collegeListingDiv} ${
                  features.certified_by === "admitquest" ? styles.varified : ""
                }`}
              >
                {features.feature.name}
              </span>
            ))}
            <span className={styles.varified} onClick={handleFeatureModal}>More</span>
            <span onClick={handleFeatureModal}>
              <Image
                alt="More Details"
                src={moreDetailsIcon}
                width={18}
                height={18}
                priority
              />
            </span>
          </div>

          <div className={styles.collegeAdvanceDetails}>
            <div>
              <span>BTech Programs</span>
              <p>{collegeCardData.programs.count} Programs</p>
            </div>
            <div>
              <span>Faculty Student Ratio</span>
              <p>
                {collegeCardData.courseSummaries[0].faculty_to_student_ratio}
              </p>
            </div>
            <div>
              <span>Fees Range</span>
              <p>
                ₹{collegeCardData.courseSummaries[0].fees_min} Lakhs - ₹
                {collegeCardData.courseSummaries[0].fees_max} Lakhs
              </p>
            </div>
            <div>
              <span>Highest Package</span>
              <p>{collegeCardData.courseSummaries[0].highest_package}</p>
            </div>
            <div>
              <span>ROI</span>
              <p>{collegeCardData.courseSummaries[0].roi}</p>
            </div>
            <div>
              <span>Average Package</span>
              <p>₹{collegeCardData.courseSummaries[0].average_package} LPA</p>
            </div>
          </div>

          <div className={styles.collegeApplicationFeeWrap}>
            <div className={styles.collegeApplicationFee}>
              <span className={styles.spanText}>Application Fees</span>
              <p>
                &#8377;
                <del>
                  {collegeCardData.courseSummaries[0].total_amount}
                </del>{" "}
                <span>
                  &#8377;{collegeCardData.courseSummaries[0].final_amount}
                </span>
              </p>
            </div>
            <button>
              <Image
                alt="Application Button"
                src={addApplicationIcon}
                width={16}
                height={16}
                priority
              />
              Application Form
            </button>
          </div>
        </div>
      </div>

      {isFeatureModalOpen && (
        <>

        <div id={styles.collegeFeaturesDetails}>
          <div className={styles.modalDiv}>
            <button
              className={styles.closeModalButton}
              onClick={handleCloseFeatureModal}
            >
              <Image src={closeButtonIcon} alt="close" width={20} height={20} />
            </button>
            <h3>College Features</h3>

            <div className={styles.collegeFeatureWrapper}>
              <div className={styles.collegeFeatureDiv}>
                <p>
                  <Image
                    alt="Verified"
                    src={varifiedIcon}
                    width={12}
                    height={12}
                    priority
                  />
                  Verified by Admitquest
                </p>

                <div className={styles.featureTypesDiv}>
                  {collegeCardData.features.admitquest.map(
                    (features, index) => (
                      <span key={index} className={styles.varifiedAdmitquest}>
                        <Image
                          alt="logo"
                          src={varifiedIcon}
                          width={12}
                          height={12}
                          priority
                        />
                        {features}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div className={styles.collegeFeatureDiv}>
                <p>
                  <Image
                    alt="Verified"
                    src={varifiedIcon}
                    width={12}
                    height={12}
                    priority
                  />
                  Verified by Portals
                </p>

                <div className={styles.featureTypesDiv}>
                  {collegeCardData.features.portals.map((features, index) => (
                    <span key={index} className={styles.varifiedPortals}>
                      <Image
                        alt="logo"
                        src={varifiedIcon}
                        width={12}
                        height={12}
                        priority
                      />
                      {features}
                    </span>
                  ))}
                </div>
              </div>
              <div className={styles.collegeFeatureDiv}>
                <p>
                  <Image
                    alt="Verified"
                    src={varifiedIcon}
                    width={12}
                    height={12}
                    priority
                  />
                  Verified by College
                </p>

                <div className={styles.featureTypesDiv}>
                  {collegeCardData.features.college.map((features, index) => (
                    <span key={index} className={styles.varifiedPortals}>
                      <Image
                        alt="logo"
                        src={varifiedIcon}
                        width={12}
                        height={12}
                        priority
                      />
                      {features}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      <div className={`${styles.fadeLayer} ${styles.collegeDetailsModalFadeLayer}`}></div>

        </>
      )}
      <div className={styles.fadeLayer}></div>
    </>
  );
};

export default CollegeDetailsModal;
