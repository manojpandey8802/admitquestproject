"use client";
import { useState, useEffect } from "react";
import CollegeListing from "../components/collegeListing/CollegeListing";
import styles from "../components/collegeListing/CollegeListing.module.scss";
import Image from "next/image";
import userIcon from "../../../../public/icons/userIcon.svg";
import { useRouter } from "next/navigation";
import whiteCheckIcon from "../../../../public/icons/whiteCheck.svg";
import Filters from "../components/filters/Filters";
import Link from "next/link";
import removeStateIcon from "../../../../public/icons/removeState.svg";
import { getInstituteList } from "@/api/services/instituteList";
import { instituteTypes } from "../colleges";
import nextNavigationIcon from "../../../../public/icons/nextNavigation.svg";
import { useSession } from "next-auth/react";  
import ArrowIcon from "../../../../public/icons/collegeCardArrow.svg";
import { useAddedColleges } from "@/context/AddedCollegesContext";
import { useApplications } from "@/hooks/useApplications";
import { useCourse } from "@/context/CourseContext";
import BackIcon from '../../../../public/icons/backButton.svg';
import AIChatButton from "@/components/AIChatButton/aichat";
interface State {
  state_id: number;
  state_name: string;
  state_slug: string;
  institute_count: number;
}

interface PaginationTypes {
  currentPage: number;
  limit: number;
  total: number;
  totalPages: number;
}

const CollegesPage = () => {
  const [selectedStates, setSelectedStates] = useState<State[]>([]);
  const router = useRouter();
  const [instituteCourseSlug, setInstituteCourseSlug] = useState("");
  const [instituteList, setInstituteList] = useState<instituteTypes[]>([]);
  const { data: session, status} = useSession(); 
 
  const { selectedCourse } = useCourse();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationTypes>({
    currentPage: 1,
    limit: 6,
    total: 0,
    totalPages: 0,
  });
  const { applicationsData } = useApplications(session?.accessToken || "");
  const { addedColleges, totalSavedMoney } = useAddedColleges();

    console.log(applicationsData?.cart.id)

  useEffect(() => {
    // Get URL parameters from the current URL
    const pathname = window.location.pathname;
    const parts = pathname.split("/colleges/");

    if (parts.length > 1) {
      const queryPart = parts[1]; // Everything after 'colleges/'
      const [slug, pageParam] = queryPart.split("&page=");
      setInstituteCourseSlug(slug);

      if (pageParam) {
        const pageNumber = parseInt(pageParam);
        if (!isNaN(pageNumber)) {
          setPagination((prev) => ({
            ...prev,
            currentPage: pageNumber,
          }));
        }
      }
    }
  }, []);


  useEffect(() => {
    let isMounted = true;

    const fetchInstituteList = async (instituteCourseSlugString: string) => {
      if (!isMounted) return;

      try {
        setIsLoading(true);
        setError(null);
        const response = await getInstituteList(
          instituteCourseSlugString,
          pagination.currentPage
        );

        if (!isMounted) return;

        if (Array.isArray(response.data)) {
          setInstituteList(response.data);
          setSelectedStates(response.states);

          setPagination((prev) => ({
            ...prev,
            total: response.pagination.total,
            totalPages: response.pagination.totalPages,
          }));

          localStorage.setItem(
            "selectedCourse",
            JSON.stringify(response.course)
          );
          localStorage.setItem(
            "selectedStates",
            JSON.stringify(response.states)
          );
          localStorage.setItem(
            "selectedCourseAndStateSlug",
            JSON.stringify(instituteCourseSlugString)
          );
        } else {
          setError("Invalid data format received");
        }
      } catch (error) {
        if (!isMounted) return;
        console.error("Error fetching courses:", error);
        setError("Failed to load colleges. Please try again.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    if (instituteCourseSlug) {
      fetchInstituteList(instituteCourseSlug);
    }

    return () => {
      isMounted = false;
    };
  }, [instituteCourseSlug, pagination.currentPage]);

  const handleNextPage = () => {
    if (pagination.currentPage < pagination.totalPages) {
      const newPage = pagination.currentPage + 1;
      setPagination((prev) => ({
        ...prev,
        currentPage: newPage,
      }));
      window.history.pushState(
        {},
        "",
        `/colleges/${instituteCourseSlug}&page=${newPage}`
      );
    }
  };

  const handlePreviousPage = () => {
    if (pagination.currentPage > 1) {
      const newPage = pagination.currentPage - 1;
      setPagination((prev) => ({
        ...prev,
        currentPage: newPage,
      }));
      window.history.pushState(
        {},
        "",
        `/colleges/${instituteCourseSlug}&page=${newPage}`
      );
    }
  };

  const handleRemoveState = (stateId: number) => {
    const newSelectedStates = selectedStates.filter(
      (state) => state.state_id !== stateId
    );
    setSelectedStates(newSelectedStates);
    localStorage.setItem("selectedStates", JSON.stringify(newSelectedStates));
    
    // Update the URL with new state slugs
    const stateSlugs = newSelectedStates.map(state => state.state_slug).join("-");
    const newSlug = `${instituteCourseSlug.split("-")[0]}-${stateSlugs}`;
    setInstituteCourseSlug(newSlug);
    localStorage.setItem("selectedCourseAndStateSlug", JSON.stringify(newSlug));
    
    // Reset pagination to first page when states change
    setPagination(prev => ({
      ...prev,
      currentPage: 1
    }));

    // Update the browser URL
    window.history.pushState({},"",`/colleges/${newSlug}&page=1`);
  };

  const handleAddState = () => {
    router.push(`/colleges?addState=true`);
  };

  return (
      <>
      <div id={styles.collegesPageWrapper}>
        
        
        <div className={styles.topHeader}>
          <Link href={`/colleges?course=${selectedCourse?.slug}-${selectedCourse?.id}`} className="backButton">
            <Image
              src={BackIcon}
              alt="Back to Course page"
              width={24}
              height={24}
            />
          </Link>

          <div className={styles.courseAndUser}>
          <span className={styles.choosedCourse}>
            {selectedCourse?.name}
          </span>
          <Link
            className={styles.userLogin}
            href={status === "authenticated" ? "/profile" : "/login"}
          >
            <Image
              src={userIcon}
              alt="user Icon"
              width={32}
              height={32}
              priority
            />
          </Link>
          <AIChatButton />
        </div>
        </div>


        <div className={styles.scrollableContainer}>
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
                if (instituteCourseSlug) {
                  setIsLoading(true);
                  const fetchData = async () => {
                    try {
                      const response = await getInstituteList(
                        instituteCourseSlug,
                        pagination.currentPage
                      );
                      if (Array.isArray(response.data)) {
                        setInstituteList(response.data);
                        setSelectedStates(response.states);
                        setPagination(prev => ({
                          ...prev,
                          total: response.pagination.total,
                          totalPages: response.pagination.totalPages,
                        }));
                      }
                    } catch {
                      setError("Failed to load colleges. Please try again.");
                    } finally {
                      setIsLoading(false);
                    }
                  };
                  fetchData();
                }
              }}
              className={styles.retryButton}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {selectedStates.length > 1 ? (
              <>
                <h1 className={styles.selectedStateName}>Showing Colleges</h1>
                <div className={`${styles.addStateWrap} ${styles.editStateWrap}`}>
                  <div className={styles.selectedStatesContainer}>
                    {selectedStates.map((state) => (
                      <p key={state.state_id} className={styles.stateSelected}>
                        <span>{state.state_name}</span>
                        <span
                          id={styles.removeState}
                          onClick={() => handleRemoveState(state.state_id)}
                        >
                          <Image
                            alt="remove state"
                            src={removeStateIcon}
                            width={12}
                            height={12}
                          />
                        </span>
                      </p>
                    ))}
                  </div>
                  <button
                    className={styles.addStateButton}
                    onClick={handleAddState}
                  >
                    Edit
                  </button>
                </div>
              </>
            ) : (
              <>
                <h1 className={styles.selectedStateName}>
                  {selectedStates.map((state) => state.state_name).join(", ")}
                  &apos;s <span>Best Colleges</span> for you
                </h1>
                <div className={styles.addStateWrap}>
                  <button
                    className={styles.addStateButton}
                    onClick={handleAddState}
                  >
                    + Another State/UT
                  </button>
                </div>
              </>
            )}

            <CollegeListing instituteList={instituteList} pagination={pagination} />
            <div className={styles.navigationButtonWrap}>
              <button
                className={`${styles.previousButton} ${
                  pagination.currentPage === 1 ? styles.hideButton : ""
                }`}
                onClick={handlePreviousPage}
              >
                <Image
                  src={nextNavigationIcon}
                  alt="Previous Navigation"
                  width={24}
                  height={24}
                />
              </button>
              <button
                className={`${styles.nextButton} ${
                  pagination.currentPage === pagination.totalPages
                    ? styles.hideButton
                    : ""
                }`}
                onClick={handleNextPage}
              >
                
                <span
                  className={`${
                    pagination.currentPage !== 1 ? styles.hideText : ""
                  }`}
                >
                  More{" "}
                </span>
                <Image
                  src={nextNavigationIcon}
                  alt="Next Navigation"
                  width={24}
                  height={24}
                />
              </button>
            </div>

            {addedColleges.length > 0 && (
              <div id={styles.applicationFormDiv}>
                <div className={styles.totalApplicationInfo}>
                  <span>
                    {addedColleges.length} Colleges Added
                    <Image
                      src={whiteCheckIcon}
                      alt="Application Form"
                      width={14}
                      height={14}
                    />
                  </span>
                  <p>Saved ₹{totalSavedMoney} in Total</p>
                </div>
                <Link href="/application">
                  Application Form <Image src={ArrowIcon} alt="Next Navigation" width={18} height={25} />
                </Link>
              </div>
            )}
          </>
        )}
      </div>
      </div>
      <Filters />
    </>
  );
};

export default CollegesPage;
