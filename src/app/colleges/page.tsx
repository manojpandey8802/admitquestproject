"use client";
import { useState, useEffect, Suspense } from "react";
import MapChart from "./components/mapDetails/MapChart";
import styles from "./components/mapDetails/MapChart.module.scss";
import Image from "next/image";
import StateSelector from "./components/stateSelector/StateSelector";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { useCourse } from "@/context/CourseContext";
import { Course } from "../../components/selectCoursePopup/selectCourse"; // Import the Course type
import {getCourseWiseInstituteCount} from "@/api/services/coursewiseinstitutes"; // Import the API function
import { useRouter, useSearchParams } from 'next/navigation';
import Link from "next/link";
import removeSatteIcon from "../../../public/icons/removeState.svg";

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

const MapPageContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isAddingState = searchParams?.get('addState') === 'true';
  const { selectedCourse, setSelectedCourse, courses } = useCourse(); // Use context
  const [selectedState, setSelectedState] = useState(""); // Initialize with an empty string

  useEffect(() => {
    if (typeof window !== "undefined") { // Ensure this runs only on the client side
      const storedState = localStorage.getItem("selectedState");
      const localStoredState = JSON.parse(storedState || "{}") as State;
      if (storedState) {
        setSelectedState(localStoredState.state_name);
      }
    }
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [totalCourseWiseStates, setTotalCourseWiseStates] = useState<State[]>([]); // State to store course-wise states

  useEffect(() => {
    const fetchCoursesWiseStates = async () => {
      try {
        const storedCourse = localStorage.getItem("selectedCourse");
        const localStoredCourse = JSON.parse(storedCourse || "{}") as localStorageCourse;
        const response = await getCourseWiseInstituteCount(localStoredCourse.id);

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
      {isAddingState && (
        <p className={styles.stateSelected}>
          <span>{selectedState}</span>
          <span id={styles.removeState}>
            <Image
            alt="remove state"
            src={removeSatteIcon}
            width={12}
            height={12}
            />
            </span>
          </p>
      )}
      <div className={styles.mapContainer}>
        <div className={styles.topFade}></div>
        <MapChart 
          selectedStates={selectedState}
          onStateClick={handleStateSelect} 
          stateData={totalCourseWiseStates}
          isAddingState={isAddingState}
        />
        <div className={styles.bottomFade}></div>
      </div>
      <div>
          <StateSelector
            selectedState={selectedState}
            onStateSelect={handleStateSelect}
            totalCourseWiseStates={totalCourseWiseStates}
            selectedCourseSlug={selectedCourse?.slug || ""}
            isAddingState={isAddingState}
          />
      </div>

      <SelectCoursePopup
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCourseSelect={handleCourseSelect}
        selectedCourse={selectedCourse}
        courses={courses}
      />

      {isAddingState && (
          <div className={styles.showAnotherStateColleges}>
            <button>Show Colleges</button>
          </div>
      )}
    </>
  );
};

const MapPage: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MapPageContent />
    </Suspense>
  );
};

export default MapPage;