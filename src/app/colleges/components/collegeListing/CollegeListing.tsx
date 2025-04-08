import styles from "./CollegeListing.module.scss";
import Image from "next/image";
import { getInstituteList } from "@/api/services/instituteList";
import { useEffect, useState } from "react";
import { useCourse } from "@/context/CourseContext";

interface institute {
  id: number;
  google_rating: number;
  institute_rank: [
    {
      id: number;
      out_of: number;
      rank: number;
      rankin_body: string;
      year: number;
    }
  ];
  last_date_to_apply: Date;
  logo: string;
  name: string;
  city_name: string;
  state_name: string;
}

const CollegeListing = () => {
  const [instituteList, setInstituteList] = useState<institute[]>([]); // State to store remaining courses for modal
  const course = useCourse(); // Use the custom hook
  const courseID = course.selectedCourse?.id; // Get the selected course ID from context

  console.log(course.selectedCourse?.id); // Log the selected course
  useEffect(() => {
    const fetchInstituteList = async () => {
      try {
        const selectedState = localStorage.getItem("selectedState");
        const stateID = selectedState
          ? JSON.parse(selectedState).state_id
          : null; // Parse object and get id
        console.log("State ID:", stateID); // Log the state ID

        if (!courseID || !stateID) {
          console.error(
            "Error: courseID or stateID not found in local storage"
          );
          return;
        }

        const response = await getInstituteList({
          courseID,
          stateID,
          page: null,
          limit: 30,
          minFee: null,
          maxFee: null,
          roiMin: null,
          roiMax: null,
          examId: null
        });
        if (Array.isArray(response.data)) {
          console.log(response.data[0].institutes);
          setInstituteList(response.data[0].institutes); // Remaining courses for modal
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchInstituteList();
  }, []);

  return (
    <>
      <div id={styles.collegeListingWrapper}>
        <div className={styles.totalCollegeCount}>
          {/* <Image src="/images/pager.svg" alt="" width={210} height={20} /> */}
          <span>Showing 6/28 Colleges</span>
        </div>

        <div className={styles.collegeListingParent}>
          {instituteList.map((institute) => (
            <div
              className={
                styles.collegeListingDiv + " " + styles.lastDateHighlight
              }
              key={institute.id}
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
              <p className={styles.lastDate}>Last date to apply 23rd Feb</p>
            </div>
          ))}

          <div className={styles.collegeListingDiv}>
            <Image
              className={styles.collegeLogo}
              src="/images/collegeListing.png"
              alt=""
              width={32}
              height={32}
            />
            <div className={styles.collegeDetails}>
              <h3 className={styles.collegeName}>
                Indian Institute of Technology
              </h3>
              <p className={styles.collegeLocation}>Chennai, Tamil Nadu</p>
              <div className={styles.collegeRatingandNirf}>
                <span>
                  <b>4.5</b>/5
                  <Image
                    src="/icons/googleIcon.svg"
                    alt=""
                    width={14}
                    height={14}
                  />
                </span>
                <span>
                  <b>#43</b>NIRF
                </span>
              </div>
            </div>
            <Image
              src="/icons/collegeCardArrow.svg"
              alt=""
              width={16}
              height={24}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CollegeListing;
