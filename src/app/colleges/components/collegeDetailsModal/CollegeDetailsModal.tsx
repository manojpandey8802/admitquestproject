import Image from "next/image";
import styles from "../collegeListing/CollegeListing.module.scss";
import addApplicationIcon from "../../../../../public/icons/addApplication.svg";
import closeButtonIcon from "../../../../../public/icons/closeButton.svg";
import { useEffect, useState, useMemo } from "react";
import { getCollegeCardDetails } from "@/api/services/collegeCardDetails";
import { useCourse } from "@/context/CourseContext";
import { CollegeDetailsModalProps, collegeCardTypes } from "../../colleges";
import varifiedIcon from "../../../../../public/icons/varified.svg";
import moreDetailsIcon from "../../../../../public/icons/moreDetails.svg";
import ProgramSelector from "../programsSelector/ProgramSelector";
import { useSession } from "next-auth/react";
import rightCheckIcon from "../../../../../public/icons/rightCheck.svg";
import SignupOtpModal from "../../../../components/AuthForm/SignupOtpModal";
import ClientRouteTracker from "../../../../app/ClientRouteTracker";
import { orderDataFetched } from "../../../../api/services/auth";
import { Order } from "@/ types/type";
import CollegeLogo from "@/components/LogoErrorHandle";
import infoIcon from "../../../../../public/icons/couponInfo.svg";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

interface Application {
  instituteId: number;
  courseId: number;
}

// Update the Order type to include updated_at
interface OrderWithDate extends Order {
  updated_at: string;
}

// Extracted components
const ApplicationButton = ({
  icon,
  text,
  className,
  onClick,
  isApplied,
  onOpenAppliedModal,
}: {
  icon: string;
  text: string;
  className?: string;
  onClick?: () => void;
  isApplied?: boolean;
  onOpenAppliedModal?: () => void;
}) => {
  return (
    <div className={styles.applicationButtonWrapper}>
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
      {isApplied && (
        <span className={styles.appliedStatus}>
          Already applied earlier
          <Image
            onClick={onOpenAppliedModal}
            src={infoIcon}
            alt="Applied Successfully"
            width={14}
            height={14}
          />
        </span>
      )}
    </div>
  );
};

const ApplicationStatusModalContent = ({
  onClose,
  collegeName,
  appliedDate,
}: {
  onClose: () => void;
  collegeName: string;
  appliedDate?: string;
}) => {
  return (
    <div id={styles.appliedStatusModal}>
      <div className={styles.modalDiv}>
        <button className={styles.closeModalButton} onClick={onClose}>
          <Image src={closeButtonIcon} alt="close" width={20} height={20} />
        </button>
        <h3>Application Status</h3>
        <span className={styles.appliedDate}>on {appliedDate}</span>
        <p>
          You have already applied to <b>{collegeName}</b>
        </p>
        <p>
          To avoid duplicate submissions, please review your previous
          application before proceeding.
        </p>
        <Link href="/profile/applications">View application details</Link>
      </div>
    </div>
  );
};

const CollegeDetailsModal = ({
  instituteId: propInstituteId,
  onClose,
}: CollegeDetailsModalProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlInstituteId = searchParams?.get("instituteid");
  const instituteId = urlInstituteId
    ? parseInt(urlInstituteId)
    : propInstituteId;

  const [collegeCardData, setCollegeCardData] =
    useState<collegeCardTypes | null>(null);
  const [isFeatureModalOpen, setIsFeatureModalOpen] = useState(false);
  const [isProgramModalOpen, setIsProgramModalOpen] = useState(false);
  const [isApplicationAdded, setIsApplicationAdded] = useState(false);
  const [isAlreadyApplied, setIsAlreadyApplied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAppliedModalOpen, setAppliedModalOpen] = useState(false);
  const course = useCourse();
  const courseID = course.selectedCourse?.id;
  const { status } = useSession();
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const [orders, setOrders] = useState<OrderWithDate[]>([]);
  const { data: session } = useSession();
  const token = session?.accessToken;

  const handleCloseAppliedModal = () => {
    setAppliedModalOpen(false);
  };

  // Store applied colleges from orders in localStorage
  useEffect(() => {
    if (orders.length > 0) {
      const appliedColleges = orders.reduce((acc: Application[], order) => {
        if (order.cart?.applications) {
          order.cart.applications.forEach((application) => {
            acc.push({
              instituteId: application.institute_id,
              courseId: application.course_id,
            });
          });
        }
        return acc;
      }, []);

      localStorage.setItem(
        "orderedApplications",
        JSON.stringify(appliedColleges)
      );
    }
  }, [orders]);

  // Memoize the college data fetching logic
  const fetchCollegeData = useMemo(
    () => async () => {
      if (!instituteId || !courseID) return;

      try {
        setIsLoading(true);
        setError(null);
        const response = await getCollegeCardDetails(courseID, instituteId);
        setCollegeCardData(response.data);
      } catch (error) {
        console.error("Error fetching college card details:", error);
        setError("Failed to load college details. Please try again.");
      } finally {
        setIsLoading(false);
      }
    },
    [instituteId, courseID]
  );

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
      const addedApplications = JSON.parse(
        localStorage.getItem("addedColleges") || "[]"
      );
      const orderedApplications = JSON.parse(
        localStorage.getItem("orderedApplications") || "[]"
      );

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
        const addedApplications = JSON.parse(
          localStorage.getItem("addedColleges") || "[]"
        );
        const isAlreadyAdded = addedApplications.some(
          (app: { instituteId: number; courseId: number }) =>
            app.instituteId === instituteId && app.courseId === courseID
        );

        if (!isAlreadyAdded) {
          addedApplications.push({ instituteId, courseId: courseID });
          localStorage.setItem(
            "addedColleges",
            JSON.stringify(addedApplications)
          );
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
        <ApplicationButton
          onClick={handleOpenModal}
          icon={addApplicationIcon}
          text="Application Form"
        />
      );
    }

    // If already applied and added to form
    if (isAlreadyApplied && isApplicationAdded) {
      return (
        <ApplicationButton
          icon={rightCheckIcon}
          text="Added to Form"
          className={styles.addedSuccessfully}
          isApplied={true}
          onOpenAppliedModal={() => setAppliedModalOpen(true)}
        />
      );
    }

    // If already applied but not added to form
    if (isAlreadyApplied) {
      return (
        <ApplicationButton
          icon={addApplicationIcon}
          isApplied={true}
          text="Application Form"
          onClick={() => setIsProgramModalOpen(true)}
          onOpenAppliedModal={() => setAppliedModalOpen(true)}
        />
      );
    }

    // If just added to form
    if (isApplicationAdded) {
      return (
        <ApplicationButton
          icon={rightCheckIcon}
          text="Added to Form"
          className={styles.addedSuccessfully}
        />
      );
    }

    // Default case - not applied and not added
    return (
      <ApplicationButton
        icon={addApplicationIcon}
        text="Application Form"
        onClick={() => setIsProgramModalOpen(true)}
      />
    );
  };

  const getAppliedDate = () => {
    if (!orders.length || !instituteId || !courseID) return "23rd Sept";

    const relevantOrder = orders.find((order) =>
      order.cart?.applications?.some(
        (app) => app.institute_id === instituteId && app.course_id === courseID
      )
    );

    if (relevantOrder?.updated_at) {
      const date = new Date(relevantOrder.updated_at);
      return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
      });
    }

    return "23rd Sept";
  };

  const handleClose = () => {
    if (urlInstituteId) {
      // If opened via URL, remove the parameter and stay on the same page
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete("instituteid");
      router.replace(newUrl.pathname + newUrl.search);
    } else {
      // If opened via props, use the original onClose
      onClose();
    }
  };

  if (!instituteId) return null;

  const renderCollegeDetails = (data: collegeCardTypes) => {
    return (
      console.log(data),
      (
        <>
          <div className={styles.collegeBasicDetails}>
            <CollegeLogo
              logo={data.logo}
              name={data.name}
              width={64}
              height={64}
            />
            <div className={styles.collegeNameLocation}>
              <p>{data.name}</p>
              <span className={styles.collegeLocation}>
                {data.city_name.name}
              </span>
            </div>
            <div className={styles.ratingAndNirf}>
              {data.google_rating && (
                <span>
                  <Image
                    src="/icons/googleIcon.svg"
                    alt=""
                    width={14}
                    height={14}
                    priority
                  />
                  <b>{data.google_rating}</b>/5 Google Rating
                </span>
              )}
              {data.institute_rank[0] && (
                <span>
                  <b>
                    #{data.institute_rank[0].rank}/
                    {data.institute_rank[0].out_of}
                  </b>{" "}
                  &nbsp;
                  {data.institute_rank[0].ranking_body} Ranking
                </span>
              )}
            </div>
          </div>

          {data.instituteFeatures.length > 0 && (
            <div className={styles.collegeFeatureDetails}>
              {data.instituteFeatures.map((features) => (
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
              <span>{data.course.display_name} Programs</span>
              <p>{data.programs.count} Programs</p>
            </div>
            <div>
              <span>Faculty Student Ratio</span>
              <p>
                {data.courseSummaries[0]?.faculty_to_student_ratio || "N/A"}
              </p>
            </div>
            <div>
              <span>Fees Range</span>
              {data.courseSummaries[0]?.fees_min === "-" ? (
                <p>{data.courseSummaries[0]?.fees_avg}</p>
              ) : (
                <p>
                  {data.courseSummaries[0]?.fees_min} -
                  {data.courseSummaries[0]?.fees_max}
                </p>
              )}
            </div>
            <div>
              <span>Highest Package</span>
              <p>₹{data.courseSummaries[0]?.highest_package} LPA</p>
            </div>
            <div>
              <span>ROI</span>
              <p>{data.courseSummaries[0]?.roi}%</p>
            </div>
            <div>
              <span>Average Package</span>
              <p>₹{data.courseSummaries[0]?.average_package} LPA</p>
            </div>
          </div>

          <div className={styles.collegeApplicationFeeWrap}>
            <div className={styles.collegeApplicationFee}>
              <span className={styles.spanText}>Application Fees</span>
              <p>
                &#8377;
                {data.courseSummaries[0]?.discount_amount == 0 ||
                data.courseSummaries[0]?.discount_amount == null ? (
                  <>{Math.trunc(data.courseSummaries[0]?.total_amount || 0)}</>
                ) : (
                  <>
                    <del>
                      {Math.trunc(data.courseSummaries[0]?.total_amount || 0)}
                    </del>{" "}
                    <span>
                      {data.courseSummaries[0]?.final_amount == 0 ? (
                        "FREE"
                      ) : (
                        <>
                          &#8377;
                          {Math.trunc(
                            data.courseSummaries[0]?.final_amount || 0
                          )}
                        </>
                      )}
                    </span>
                  </>
                )}
              </p>
            </div>
            {renderApplicationButton()}
          </div>
        </>
      )
    );
  };

  const renderProgramSelector = () => {
    if (!collegeCardData) return null;

    const courseSummary = collegeCardData.courseSummaries[0];
    if (!courseSummary) return null;

    return (
      <ProgramSelector
        isOpen={isProgramModalOpen}
        onClose={(success) => handleProgramModalClose(success)}
        selectedCourse={courseSummary.course_name}
        courses={{
          count: collegeCardData.programs.count,
          list: collegeCardData.programs.list.map((program) => ({
            ...program,
            institute_course_name: program.name,
            id: program.institute_program_id,
          })),
        }}
        instituteName={collegeCardData.name}
        courseName={collegeCardData.course.display_name}
        instituteLogo={collegeCardData.logo}
        instituteCity={collegeCardData.city_name.name}
        instituteState={collegeCardData.state_name.name}
        instituteCourseSummaryId={courseSummary.id}
        savedMoney={courseSummary.total_amount - courseSummary.final_amount}
        buttonType="addApplication"
        applicationId={null}
        instituteProgramIds={null}
        onProgramUpdate={() => {}}
      />
    );
  };

  return (
    <>
      <div id={styles.collegeDetailsModalWrapper}>
        <div className={styles.collegeDetailsModalDiv}>
          <button onClick={handleClose} className={styles.closeButton}>
            <Image alt="Close" src={closeButtonIcon} width={24} height={24} />
          </button>

          {collegeCardData?.courseSummaries[0]?.last_date_to_apply && (
            <div className={styles.lastDateApply}>
              Last date to apply{" "}
              {new Date(
                collegeCardData?.courseSummaries[0]?.last_date_to_apply
              ).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
            </div>
          )}

          {isLoading ? (
            <div className={styles.loadingContainer}>
              <div className={styles.simpleLoader}></div>
            </div>
          ) : error ? (
            <div className={styles.errorContainer}>
              <p>{error}</p>
              <button
                onClick={() => {
                  setError(null);
                  fetchCollegeData();
                }}
                className={styles.retryButton}
              >
                Retry
              </button>
            </div>
          ) : collegeCardData ? (
            renderCollegeDetails(collegeCardData)
          ) : null}
        </div>
      </div>

      {isFeatureModalOpen && collegeCardData && (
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

      {renderProgramSelector()}

      {isModalOpen && (
        <SignupOtpModal
          mobile=""
          step={1}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}

      {isAppliedModalOpen && (
        <ApplicationStatusModalContent
          onClose={handleCloseAppliedModal}
          collegeName={collegeCardData?.name || ""}
          appliedDate={getAppliedDate()}
        />
      )}

      <ClientRouteTracker />
    </>
  );
};

export default CollegeDetailsModal;
