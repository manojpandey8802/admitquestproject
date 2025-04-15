"use client";
import styles from "./CollegeListing.module.scss";
import Image from "next/image";
import { getInstituteList } from "@/api/services/instituteList";
import { useEffect, useState } from "react";
import CollegeDetailsModal from "../collegeDetailsModal/CollegeDetailsModal";
import { instituteTypes } from "@/app/colleges/colleges";
import nextNavigationIcon from "../../../../../public/icons/nextNavigation.svg";
import collegeDefaultLogo from "../../../../../public/images/collegeDefaultLogo.svg";

interface PaginationTypes {
  currentPage: number;
  limit: number;
  total: number;
  totalPages: number;
}

const CollegeListing = () => {
  const [instituteList, setInstituteList] = useState<instituteTypes[]>([]);
  const [selectedInstituteId, setSelectedInstituteId] = useState<number | null>(
    null
  );
  const [instituteCourseSlug, setInstituteCourseSlug] = useState("");
  const [pagination, setPagination] = useState<PaginationTypes>({
    currentPage: 1,
    limit: 6,
    total: 0,
    totalPages: 0,
  });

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
    const fetchInstituteList = async (instituteCourseSlugString: string) => {
      try {
        const response = await getInstituteList(
          instituteCourseSlugString,
          pagination.currentPage
        );

        if (Array.isArray(response.data)) {
          setInstituteList(response.data[0].institutes);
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
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    if (instituteCourseSlug) {
      fetchInstituteList(instituteCourseSlug);
    }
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

  return (
    <>
      <div id={styles.collegeListingWrapper}>
        <div className={styles.totalCollegeCount}>
          <span>
            Colleges {(pagination.currentPage - 1) * 6 + 1}-
            {Math.min(pagination.currentPage * 6, pagination.total)} out of{" "}
            {pagination.total}
          </span>
        </div>

        <div className={styles.collegeListingParent}>
          {instituteList.map((institute) => (
            <div
              className={`${styles.collegeListingDiv} ${
                institute.last_date_to_apply !== null
                  ? styles.lastDateHighlight
                  : ""
              }`}
              key={institute.id}
              onClick={() => setSelectedInstituteId(institute.id)}
            >
              <div className={styles.collegeDetails}>
              <Image
            className={styles.collegeLogo}
            src={collegeDefaultLogo}
            alt={institute.name}
            width={32}
            height={32}
          />
              <div>
                <h3 className={styles.collegeName}>{institute.name}</h3>
                <p className={styles.collegeLocation}>{institute.city_name}</p>
                <div className={styles.collegeRatingandNirf}>
                  {institute.google_rating !== null && (
                    <span>
                      <b>{institute.google_rating}</b>/5
                      <Image
                        src="/icons/googleIcon.svg"
                        alt=""
                        width={14}
                        height={14}
                      />
                    </span>
                  )}

                  {institute.institute_rank !== null &&
                    institute.institute_rank.length > 0 && (
                      <span>
                        <b>#{institute.institute_rank[0].rank}</b>
                        {institute.institute_rank[0].rankin_body}
                      </span>
                    )}
                </div>
              </div>
            </div>
              <Image
                src="/icons/collegeCardArrow.svg"
                alt=""
                width={16}
                height={24}
              />
              {institute.last_date_to_apply !== null && (
                <p className={styles.lastDate}>Last date to apply 23rd Feb</p>
              )}
            </div>
          ))}
        </div>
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
      </div>

      <CollegeDetailsModal
        instituteId={selectedInstituteId}
        onClose={() => setSelectedInstituteId(null)}
      />
    </>
  );
};

export default CollegeListing;
