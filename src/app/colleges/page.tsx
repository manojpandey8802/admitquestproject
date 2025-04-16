"use client";
import { useState, useEffect, Suspense, useCallback } from "react";
import MapChart from "./components/mapDetails/MapChart";
import styles from "./components/mapDetails/MapChart.module.scss";
import Image from "next/image";
import StateSelector from "./components/stateSelector/StateSelector";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { useCourse } from "@/context/CourseContext";
import { Course } from "../../components/selectCoursePopup/selectCourse"; // Import the Course type
import { getCourseWiseInstituteCount } from "@/api/services/coursewiseinstitutes"; // Import the API function
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import removeSatteIcon from "../../../public/icons/removeState.svg";
import { useStates } from '@/context/StateContext';
import nextArrowIcon from "../../../public/icons/collegeCardArrow.svg";
import { useUser } from "@/context/UserContext"; 
import {getSession } from "next-auth/react";

interface State {
  state_id: number;
  state_name: string;
  state_slug: string;
  institute_count: number;
}
interface ExtendedSession {
  accessToken?: string;
  expires: string;
}
interface localStorageCourse {
  display_name: string;
  id: number;
  name: string;
  short_name: string;
}

const MapPageContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isAddingState = searchParams?.get("addState") === "true";
  const courseSlug = searchParams?.get("course"); // Get course slug from URL
  const { selectedCourse, setSelectedCourse, courses } = useCourse(); // Use context
  const [selectedState, setSelectedState] = useState(""); // Current state being selected
  const [selectedStates, setSelectedStates] = useState<State[]>([]); // Array of all selected states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [totalCourseWiseStates, setTotalCourseWiseStates] = useState<State[]>([]); // State to store course-wise states
  const [courseAndStateSlug, setCourseAndStateSlug] = useState("");
  const [canAddMoreStates, setCanAddMoreStates] = useState(true);
  const { states } = useStates();
  const { user } = useUser();


  const checkSession = async () => {
    const session = await getSession();
    const token = (session as ExtendedSession)?.accessToken || null;
    console.log('logintokr', token)
  };


  useEffect(() => {
    if (typeof window !== "undefined") {
      checkSession();
      // Ensure this runs only on the client side
      const storedCourseAndStateSlug = localStorage.getItem("selectedCourseAndStateSlug");
      if (storedCourseAndStateSlug && isAddingState) {
        setCourseAndStateSlug(JSON.parse(storedCourseAndStateSlug));
      }
      
      // Load selected states from localStorage
      const storedSelectedStates = localStorage.getItem("selectedStates");
      if (storedSelectedStates) {
        setSelectedStates(JSON.parse(storedSelectedStates));
      }
      

      const storedState = localStorage.getItem("selectedState");
      const localStoredState = JSON.parse(storedState || "{}") as State;
      if (storedState) {
        setSelectedState(localStoredState.state_name);
      }
    }
  }, [isAddingState]);

  // Update canAddMoreStates whenever selectedStates changes
  useEffect(() => {
    setCanAddMoreStates(selectedStates.length < 3);
  }, [selectedStates]);

  // Function to get course ID from localStorage or URL
  const getCourseIdFromUrl = useCallback((): number | null => {  
    
    const storedCourse = localStorage.getItem("selectedCourse");
    if (storedCourse) {
      const parsedCourse = JSON.parse(storedCourse) as localStorageCourse;
      if (parsedCourse.id) {
        return parsedCourse.id;
      }
    }

    // If not in localStorage, get from URL
    if (courseSlug && courses.length > 0) {
      // Extract course ID from the slug (assuming format like "engineering-2")
      const courseIdMatch = courseSlug.match(/-(\d+)$/);
      if (courseIdMatch) {
        return parseInt(courseIdMatch[1], 10);
      }
    }
    return null;
  }, [courseSlug, courses]);

  useEffect(() => {
    const handleCourseFromUrl = async () => {
      const courseId = getCourseIdFromUrl();

      if (courseId) {
        // Find the course in the available courses
        const course = courses.find((c) => c.id === courseId);
        if (course) {
          setSelectedCourse(course);
        }
        
        try {
          const response = await getCourseWiseInstituteCount(courseId);
          if (Array.isArray(response.data.states)) {
            setTotalCourseWiseStates(response.data.states);
          } else {
            console.error("Error: Response is not an array");
          }
        } catch (error) {
          console.error("Error fetching course-wise states:", error);
        }
      }
    };

    handleCourseFromUrl();
  }, [getCourseIdFromUrl, setSelectedCourse, courses]);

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
    router.push(
      `/colleges?course=${encodeURIComponent(course.slug)}-${course.id}`
    ); // Update URL with selected course and include the course ID
    try {
      // Fetch new state data for selected course
      const response = await getCourseWiseInstituteCount(course.id);
      if (Array.isArray(response.data.states)) {
        setTotalCourseWiseStates(response.data.states);
      } else {
        console.error("Error: Response is not an array");
      }
    } catch (error) {
      console.error("Error fetching course-wise states:", error);
    }
  };

  const handleAddState = () => {
    if (!selectedState || !canAddMoreStates) return;
    
    // Find the state object from the selected state name
    const stateToAdd = totalCourseWiseStates.find(
      (state) => state.state_name === selectedState
    );
    
    if (stateToAdd && !selectedStates.some(state => state.state_id === stateToAdd.state_id)) {
      const newSelectedStates = [...selectedStates, stateToAdd];
      setSelectedStates(newSelectedStates);
      // Save to localStorage
      localStorage.setItem("selectedStates", JSON.stringify(newSelectedStates));
      
      // Update the courseAndStateSlug for the URL
      const stateSlugs = newSelectedStates.map(state => state.state_slug).join("-");
      const newSlug = `${selectedCourse?.slug}-${stateSlugs}`;
      setCourseAndStateSlug(newSlug);
      // localStorage.setItem("selectedCourseAndStateSlug", newSlug);
      
      // Reset the selected state
      setSelectedState("");
    }
  };

  const handleRemoveState = (stateId: number) => {
    const newSelectedStates = selectedStates.filter(state => state.state_id !== stateId);
    setSelectedStates(newSelectedStates);
    
    // Save to localStorage
    localStorage.setItem("selectedStates", JSON.stringify(newSelectedStates));
    
    // Update the courseAndStateSlug for the URL
    const stateSlugs = newSelectedStates.map(state => state.state_slug).join("-");
    const newSlug = `${selectedCourse?.slug}-${stateSlugs}`;
    setCourseAndStateSlug(newSlug);
    // localStorage.setItem("selectedCourseAndStateSlug", newSlug);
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
          <Link 
            className={styles.userLogin}
            href={user?.mobile ? "/profile" : "/login"}
          >
            <Image
              src="./icons/userIcon.svg"
              alt="user Icon"
              width={32}
              height={32}
              priority
            />
          </Link>
        </div>
      </div>
      <p className={styles.choosedState}>Select preferred State/UT</p>
      
      {/* Display all selected states */}
      <div className={styles.selectedStatesContainer}>
        {selectedStates.map((state) => (
          <p key={state.state_id} className={styles.stateSelected}>
            <span>{state.state_name}</span>
            <span id={styles.removeState} onClick={() => handleRemoveState(state.state_id)}>
              <Image
                alt="remove state"
                src={removeSatteIcon}
                width={12}
                height={12}
              />
            </span>
          </p>
        ))}
      </div>
      
      <div className={styles.mapContainer}>
        <div className={styles.topFade}></div>
        {!isAddingState ? (
        <MapChart
          selectedStates={states}
          onStateClick={handleStateSelect}
          stateData={totalCourseWiseStates}
          isAddingState={isAddingState}
        />
        ) : (
          <MapChart
            selectedStates={selectedStates}
            onStateClick={handleStateSelect}
            stateData={totalCourseWiseStates}
          isAddingState={isAddingState}

          />
        )}
        <div className={styles.bottomFade}></div>
      </div>
      <div>
        <StateSelector
          selectedStateName={selectedState}
          onStateSelect={handleStateSelect}
          totalCourseWiseStates={totalCourseWiseStates}
          selectedCourseSlug={selectedCourse?.slug || ""}
          selectedCourseId={
            selectedCourse?.id ? selectedCourse.id.toString() : ""
          }
          isAddingState={isAddingState}
          onAddState={handleAddState}
          canAddMoreStates={canAddMoreStates}
          selectedStates={selectedStates}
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
          <Link href={`/colleges/${courseAndStateSlug}`}>Show Colleges 
          <Image src={nextArrowIcon} alt="Next Arrow" width={24} height={24} priority />
          </Link>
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
