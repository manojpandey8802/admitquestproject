"use client";
import styles from "./CollegeListing.module.scss";
import Image from "next/image";
import { getInstituteList } from "@/api/services/instituteList";
import { useEffect, useState } from "react";
import CollegeDetailsModal from "../collegeDetailsModal/CollegeDetailsModal";
import { useCourse } from "@/context/CourseContext";
import { getCourseWiseInstituteCount } from "@/api/services/coursewiseinstitutes";
import { instituteTypes, StateData } from "@/app/colleges/colleges";

const CollegeListing = () => {
  const [instituteList, setInstituteList] = useState<instituteTypes[]>([]);
  const [selectedInstituteId, setSelectedInstituteId] = useState<number | null>(
    null
  );
  const { courses } = useCourse(); // Use courses from context
  const [courseID, setCourseID] = useState<string | null>(null);
  const [stateIDs, setStateIDs] = useState<string[]>([]);
  // Add effect to store matching course in localStorage
  useEffect(() => {
    if (courseID && courses && courses.length > 0) {
      const matchingCourse = courses.find(
        (course) => course.id.toString() === courseID
      );
      if (matchingCourse) {
        localStorage.setItem("selectedCourse", JSON.stringify(matchingCourse));
      }
    }
  }, [courseID, courses]);

  useEffect(() => {
    // Get URL parameters from the current URL
    const pathname = window.location.pathname;
    const parts = pathname.split("/").filter(Boolean);

    if (parts.length > 0) {
      // Extract the query part after the question mark
      const queryPart = window.location.search.substring(1); // Remove the '?' character

      if (queryPart) {
        const [courseIdPart, stateIdsPart] = queryPart.split("-");
        setCourseID(courseIdPart);
        setStateIDs(stateIdsPart ? stateIdsPart.split(",") : []);
      }
    }
  }, []);

  useEffect(() => {
    const fetchInstituteList = async () => {
      try {
        if (!courseID || stateIDs.length === 0) {
          console.error("Error: courseID or stateIDs not found in URL");
          return;
        }

        const response = await getInstituteList({
          courseID: Number(courseID),
          stateID: stateIDs.map(Number)[0], // Assuming the function expects a single number for stateID
          page: null,
          limit: 200,
          minFee: null,
          maxFee: null,
          roiMin: null,
          roiMax: null,
          examId: null,
        });

        if (Array.isArray(response.data)) {
          setInstituteList(response.data[0].institutes);
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    if (courseID && stateIDs.length > 0) {
      fetchInstituteList();
    }
  }, [courseID, stateIDs]);

  useEffect(() => {
    const fetchStateWiseInstituteCount = async (courseID: number) => {
      try {
        const response = await getCourseWiseInstituteCount(courseID);
        if (Array.isArray(response.data)) {
          // Check if any state ID matches and store in localStorage
          if (stateIDs.length > 0) {
            const matchingState = response.data.find((state: StateData) =>
              stateIDs.includes(state.state_id.toString())
            );

            if (matchingState) {
              localStorage.setItem("selectedState",JSON.stringify(matchingState));
            }
          }
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    if (courseID) {
      fetchStateWiseInstituteCount(Number(courseID));
    }
  }, [courseID, stateIDs]);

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
