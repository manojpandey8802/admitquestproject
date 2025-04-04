"use client";
import { useState, useEffect } from "react";
import MapChart from "./components/mapDetails/MapChart";
import styles from "./components/mapDetails/MapChart.module.scss";
import Image from "next/image";
import StateSelector from "./components/stateSelector/StateSelector";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { useCourse } from "@/context/CourseContext";
import { getAllCourses } from "@/api/services/courses"; // Import the API function
import { Course } from "../../components/selectCoursePopup/selectCourse"; // Import the Course type
import {getCourseWiseInstituteCount} from "@/api/services/coursewiseinstitutes"; // Import the API function
import { useRouter } from 'next/navigation';
import Link from "next/link";

interface State {
  state_id: number;
  state_name: string;
  institute_count: number;
}

interface localStorageCourse {
  display_name: string;
  id: number
  name: string;
  short_name: string;
}

const MapPage: React.FC = () => {
  const router = useRouter();
  const { selectedCourse, setSelectedCourse } = useCourse(); // Use context
  const [selectedState, setSelectedState] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allCourses, setAllCourses] = useState<Course[]>([]); // State to store all courses
  const [totalCourseWiseStates, setTotalCourseWiseStates] = useState<State[]>([]); // State to store course-wise states

  // Fetch all courses on component mount
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getAllCourses();
        if (Array.isArray(response.data)) {
          setAllCourses(response.data); // Store the full list of courses
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);
  

  useEffect(() => {
    const fetchCoursesWiseStates = async () => {
      try {
        const storedCourse = localStorage.getItem("selectedCourse");
        const localStoredCourse = JSON.parse(storedCourse || "{}") as localStorageCourse;
        const response = await getCourseWiseInstituteCount(localStoredCourse?.id);

        if (Array.isArray(response.data)) {
          // Transform the data to match the State interface
          const transformedStates = response.data;
          setTotalCourseWiseStates(transformedStates);
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCoursesWiseStates();
  }, []);

  const handleStateSelect = (state: string) => {
    setSelectedState(state);
  };

  // Add new handler for next button click
  const handleNextClick = () => {
    if (selectedCourse && selectedState) {
      const courseSlug = selectedCourse.name.toLowerCase().replace(/\s+/g, '-');
      const stateSlug = selectedState.toLowerCase().replace(/\s+/g, '-');
      router.push(`/colleges/${courseSlug}-${stateSlug}`);
    }
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleCourseSelect = async (course: Course) => {
    setSelectedCourse(course); // Update the global selected course
    setIsModalOpen(false); // Close the modal after selection
    
    // Update URL with selected course
    router.push(`/colleges?course=${encodeURIComponent(course.slug)}`);
    
    // Fetch new state data for selected course
    try {
      const response = await getCourseWiseInstituteCount(course.id);
      if (Array.isArray(response.data)) {
        setTotalCourseWiseStates(response.data);
      } else {
        console.error("Error: Response is not an array");
      }
    } catch (error) {
      console.error("Error fetching course-wise states:", error);
    }
  };

  return (
    <>
      <div className={styles.topHeader}>
        <Link href="/start-application" className="backButton">
          <Image
            src="./icons/backButton.svg"
            alt="Back to Course page"
            width={24}
            height={24}
            />
          </Link>
        <div className={styles.courseAndUser}>
          <span className={styles.choosedCourse} onClick={handleOpenModal}>
            {selectedCourse?.name || "Select a Course"}
          </span>
          <div className={styles.userLogin}>
            <Image
              src="./icons/userIcon.svg"
              alt="user Icon"
              width={32}
              height={32}
              priority
            />
          </div>
        </div>
      </div>
      <p className={styles.choosedState}>Select preferred State/UT</p>
      <div className={styles.mapContainer}>
        <div className={styles.topFade}></div>
        <MapChart 
          selectedState={selectedState}
          onStateClick={handleStateSelect} 
          stateData={totalCourseWiseStates}
        />
        <div className={styles.bottomFade}></div>
      </div>
      <div>
        <StateSelector
          selectedState={selectedState}
          onStateSelect={handleStateSelect}
          totalCourseWiseStates={totalCourseWiseStates}
          onNextClick={handleNextClick}
        />
      </div>

      <SelectCoursePopup
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCourseSelect={handleCourseSelect} // Update global selected course
        selectedCourse={selectedCourse} // Pass the global selected course
        courses={allCourses} // Pass the full list of courses to the modal
      />
    </>
  );
};

export default MapPage;