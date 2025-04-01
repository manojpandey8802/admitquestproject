"use client";
import { useState, useEffect } from "react";
import MapChart from "./components/mapDetails/MapChart";
import styles from "./components/mapDetails/MapChart.module.scss";
import BackButton from "@/components/BackButton/BackButton";
import Image from "next/image";
import StateSelector from "./components/stateSelector/StateSelector";
import SelectCoursePopup from "@/components/SelectCoursePopup/SelectCoursePopup";
import { useCourse } from "@/context/CourseContext";
import { getAllCourses } from "@/api/services/courses"; // Import the API function
import { Course } from "@/components/SelectCoursePopup/selectCourse"; // Import the Course type
import {getCourseWiseInstituteCount} from "@/api/services/coursewiseinstitutes"; // Import the API function

interface MapPageProps {
  selectedCourseProp: string;
}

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

const MapPage: React.FC<MapPageProps> = () => {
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

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course); // Update the global selected course
    setIsModalOpen(false); // Close the modal after selection
  };

  return (
    <>
      <div className={styles.topHeader}>
        <BackButton />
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
          totalCourseWiseStates={totalCourseWiseStates} // Pass the full list of courses to the state selector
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