"use client";
import styles from "./CollegeListing.module.scss";
import Image from "next/image";
import { getInstituteList } from "@/api/services/instituteList";
import { useEffect, useState } from "react";
import CollegeDetailsModal from "../collegeDetailsModal/CollegeDetailsModal";
import { instituteTypes } from "@/app/colleges/colleges";

const CollegeListing = () => {
  const [instituteList, setInstituteList] = useState<instituteTypes[]>([]);
  const [selectedInstituteId, setSelectedInstituteId] = useState<number | null>(null);
  const [instituteCourseSlug, setInstituteCourseSlug] = useState("");

  useEffect(() => {
    // Get URL parameters from the current URL
    const pathname = window.location.pathname;
    const parts = pathname.split("/colleges/");

    if (parts.length > 1) {
      const queryPart = parts[1]; // Everything after 'colleges/'
      setInstituteCourseSlug(queryPart);
    }
  }, []);

  useEffect(() => {
    const fetchInstituteList = async (instituteCourseSlugString: string) => {
      try {
        const response = await getInstituteList(instituteCourseSlugString);

        if (Array.isArray(response.data)) {
          setInstituteList(response.data[0].institutes);
          localStorage.setItem("selectedCourse",JSON.stringify(response.course));
          localStorage.setItem("selectedState",JSON.stringify(response.states[0]));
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
  }, [instituteCourseSlug]);

  return (
    <>
      <div id={styles.collegeListingWrapper}>
        <div className={styles.totalCollegeCount}>
          {/* <Image src="/images/pager.svg" alt="" width={210} height={20} /> */}
          <span>Showing 6/28 Colleges</span>
        </div>

        <div className={styles.collegeListingParent}>
          {instituteList.slice(0, 6).map((institute) => (
            <div
              className={`${styles.collegeListingDiv} ${
                institute.last_date_to_apply !== null
                  ? styles.lastDateHighlight
                  : ""
              }`}
              key={institute.id}
              onClick={() => setSelectedInstituteId(institute.id)}
            >
              {/* <Image
            className={styles.collegeLogo}
            src={institute.logo}
            alt={institute.name}
            width={32}
            height={32}
          /> */}
              <div className={styles.collegeDetails}>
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
      </div>

      <CollegeDetailsModal
        instituteId={selectedInstituteId}
        onClose={() => setSelectedInstituteId(null)}
      />
    </>
  );
};

export default CollegeListing;
