import Image from "next/image";
import styles from "../collegeListing/CollegeListing.module.scss";
import addApplicationIcon from "../../../../../public/icons/addApplication.svg";
import closeButtonIcon from "../../../../../public/icons/closeButton.svg";
import { useEffect, useState, useMemo } from "react";
import { getCollegeCardDetails } from "@/api/services/collegeCardDetails";
import { useCourse } from "@/context/CourseContext";
import collegeTempLogo from "../../../../../public/images/collegeTempLogo.png";
import { CollegeDetailsModalProps, collegeCardTypes } from "../../colleges";
import varifiedIcon from "../../../../../public/icons/varified.svg";
import moreDetailsIcon from "../../../../../public/icons/moreDetails.svg";
import ProgramSelector from "../programsSelector/ProgramSelector";
import Link from "next/link";
import { useSession } from "next-auth/react";
import rightCheckIcon from "../../../../../public/icons/rightCheck.svg";
import SignupOtpModal from "../../../../components/AuthForm/SignupOtpModal";
import ClientRouteTracker from "../../../../app/ClientRouteTracker";
import { orderDataFetched } from "../../../../api/services/auth";
import { Order } from "@/ types/type";

interface Application {
  instituteId: number;
  courseId: number;
}

// Extracted components
const ApplicationButton = ({ 
  icon, 
  text, 
  className, 
  onClick 
}: { 
  icon: string; 
  text: string; 
  className?: string; 
  onClick?: () => void;
}) => (
  <button className={className} onClick={onClick}>
    <Image
      alt="Application Button"
      src={icon}
      width={16}
      height={16}
      priority
    />
    {text}
  </button>
);

const CollegeDetailsModal = ({
  instituteId,
  onClose,
}: CollegeDetailsModalProps) => {
  const [collegeCardData, setCollegeCardData] = useState<collegeCardTypes | null>(null);
  const [isFeatureModalOpen, setIsFeatureModalOpen] = useState(false);
  const [isProgramModalOpen, setIsProgramModalOpen] = useState(false);
  const [isApplicationAdded, setIsApplicationAdded] = useState(false);
  const [isAlreadyApplied, setIsAlreadyApplied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const course = useCourse();
  const courseID = course.selectedCourse?.id;
  const { status } = useSession();
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const { data: session } = useSession();
  const token = session?.accessToken;

  console.log(collegeCardData)

  // Store applied colleges from orders in localStorage
  useEffect(() => {
    if (orders.length > 0) {
      const appliedColleges = orders.reduce((acc: Application[], order) => {
        if (order.cart?.applications) {
          order.cart.applications.forEach((application) => {
            acc.push({
              instituteId: application.institute_id,
              courseId: application.course_id
            });
          });
        }
        return acc;
      }, []);

      localStorage.setItem('orderedApplications', JSON.stringify(appliedColleges));
    }
  }, [orders]);

  // ordered data list

  // Memoize the college data fetching logic
  const fetchCollegeData = useMemo(() => async () => {
    if (!instituteId || !courseID) return;
    
    try {
      const response = await getCollegeCardDetails(courseID, instituteId);
      setCollegeCardData(response.data);
    } catch (error) {
      console.error("Error fetching college card details:", error);
    }
  }, [instituteId, courseID]);

  // Optimize useEffect for college data
  useEffect(() => {
    fetchCollegeData();
  }, [fetchCollegeData]);

  // Optimize orders fetching
  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;

      try {
        const { data, message } = await orderDataFetched(token);
        if (Array.isArray(data)) {
          setOrders(data);
        } else {
          console.log(message);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchOrders();
  }, [token]);

  // Optimize application status check
  useEffect(() => {
    if (!instituteId || !courseID) return;

    try {
      const addedApplications = JSON.parse(localStorage.getItem('addedColleges') || '[]');
      const orderedApplications = JSON.parse(localStorage.getItem('orderedApplications') || '[]');
      
      const isAdded = addedApplications.some(
        (app: Application) => 
          app.instituteId === instituteId && app.courseId === courseID
      );
      
      const isOrdered = orderedApplications.some(
        (app: Application) => 
          app.instituteId === instituteId && app.courseId === courseID
      );
      
      setIsApplicationAdded(isAdded);
      setIsAlreadyApplied(isOrdered);
    } catch (error) {
      console.error("Error parsing applications from localStorage:", error);
      setIsApplicationAdded(false);
      setIsAlreadyApplied(false);
    }
  }, [instituteId, courseID]);

  const handleFeatureModal = () => {
    setIsFeatureModalOpen(true);
  };

  const handleCloseFeatureModal = () => {
    setIsFeatureModalOpen(false);
  };

  const handleProgramModalClose = (wasSuccessful: boolean = false) => {
    setIsProgramModalOpen(false);
    if (wasSuccessful && instituteId && courseID) {
      try {
        const addedApplications = JSON.parse(localStorage.getItem('addedColleges') || '[]');
        const isAlreadyAdded = addedApplications.some(
          (app: { instituteId: number; courseId: number }) => 
            app.instituteId === instituteId && app.courseId === courseID
        );
        
        if (!isAlreadyAdded) {
          addedApplications.push({ instituteId, courseId: courseID });
          localStorage.setItem('addedColleges', JSON.stringify(addedApplications));
        }
        setIsApplicationAdded(true);
        // Close the CollegeDetailsModal when program selection is successful
        onClose();
      } catch (error) {
        console.error("Error updating addedColleges in localStorage:", error);
      }
    }
  };

  // Optimize the application button rendering
  const renderApplicationButton = () => {
    if (status !== "authenticated") {
      return (
        <Link href="#" onClick={handleOpenModal}>
          <ApplicationButton icon={addApplicationIcon} text="Application Form" />
        </Link>
      );
    }

    if (isAlreadyApplied) {
      return (
        <ApplicationButton 
          icon={rightCheckIcon} 
          text="Already Applied" 
          className={styles.addedSuccessfully} 
        />
      );
    }

    if (isApplicationAdded) {
      return (
        <ApplicationButton 
          icon={rightCheckIcon} 
          text="Added to Form" 
          className={styles.addedSuccessfully} 
        />
      );
    }

    return (
      <ApplicationButton 
        icon={addApplicationIcon} 
        text="Application Form" 
        onClick={() => setIsProgramModalOpen(true)} 
      />
    );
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
              src={collegeCardData.logo}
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
              {collegeCardData.institute_rank[0] && (
                <span>
                  <b>#{collegeCardData.institute_rank[0].out_of}</b> &nbsp;
                  {collegeCardData.institute_rank[0].ranking_body} Ranking
                </span>
              )}
            </div>
          </div>

          {collegeCardData.instituteFeatures.length > 0 && (
            <div className={styles.collegeFeatureDetails}>
              {collegeCardData.instituteFeatures.map((features) => (
                <span
                  key={features.id}
                  className={`${styles.collegeListingDiv} ${
                    features.certified_by === "admitquest"
                      ? styles.varified
                      : ""
                  }`}
                >
                  {features.feature.name}
                </span>
              ))}
              <span className={styles.varified} onClick={handleFeatureModal}>
                More
              </span>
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
          )}

          <div className={styles.collegeAdvanceDetails}>
            <div>
              <span>{collegeCardData.course.display_name} Programs</span>
              <p>{collegeCardData.programs.count} Programs</p>
            </div>
            <div>
              <span>Faculty Student Ratio</span>
              <p>
                {collegeCardData.courseSummaries[0].faculty_to_student_ratio || "N/A"}
              </p>
            </div>
            <div>
              <span>Fees Range</span>
              {collegeCardData.courseSummaries[0].fees_min == "-" ? (
                <p>{collegeCardData.courseSummaries[0].fees_avg}</p>
              ) : (
                <p>
                {collegeCardData.courseSummaries[0].fees_min} - 
                {collegeCardData.courseSummaries[0].fees_max}
              </p>
              )}
              
            </div>
            <div>
              <span>Highest Package</span>
              <p>₹{collegeCardData.courseSummaries[0].highest_package} LPA</p>
            </div>
            <div>
              <span>ROI</span>
              <p>{collegeCardData.courseSummaries[0].roi}%</p>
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
                  {Math.trunc(collegeCardData.courseSummaries[0].total_amount)}
                </del>{" "}
                <span>
                  &#8377;{Math.trunc(collegeCardData.courseSummaries[0].final_amount)}
                </span>
              </p>
            </div>
            {renderApplicationButton()}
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
                <Image
                  src={closeButtonIcon}
                  alt="close"
                  width={20}
                  height={20}
                />
              </button>
              <h3>College Features</h3>

              <div className={styles.collegeFeatureWrapper}>
                {collegeCardData.instituteFeatures.length > 0 && (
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
                          <span
                            key={index}
                            className={styles.varifiedAdmitquest}
                          >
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
                )}
                {collegeCardData.features.portals.length > 0 && (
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
                      {collegeCardData.features.portals.map(
                        (features, index) => (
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
                        )
                      )}
                    </div>
                  </div>
                )}
                {collegeCardData.features.college.length > 0 && (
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
                      {collegeCardData.features.college.map(
                        (features, index) => (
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
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div
            className={`${styles.fadeLayer} ${styles.collegeDetailsModalFadeLayer}`}
          ></div>
        </>
      )}
      <div className={styles.fadeLayer}></div>

      <ProgramSelector
        isOpen={isProgramModalOpen}
        onClose={(success) => handleProgramModalClose(success)}
        selectedCourse={collegeCardData.courseSummaries[0].course_name}
        courses={{
          count: collegeCardData.programs.count,
          list: collegeCardData.programs.list.map(program => ({
            ...program,
            institute_course_name: program.name,
            id: program.institute_program_id
          }))
        }}
        instituteName={collegeCardData.name}
        courseName={collegeCardData.course.display_name}
        instituteLogo={
          collegeCardData.logo === "string"
            ? collegeCardData.logo
            : collegeTempLogo.src
        }
        instituteCity={collegeCardData.city_name.name}
        instituteState={collegeCardData.state_name.name}
        instituteCourseSummaryId={collegeCardData.courseSummaries[0].id}
        savedMoney={collegeCardData.courseSummaries[0].total_amount - collegeCardData.courseSummaries[0].final_amount}
        buttonType="addApplication"
        applicationId={null}
      />

        {isModalOpen && (
          <SignupOtpModal
            mobile=""
            step={1}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}

        <ClientRouteTracker />
    </>
  );
};

export default CollegeDetailsModal;
