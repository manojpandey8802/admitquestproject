"use client";
import Image from "next/image";
import styles from "./startApplication.module.scss";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useState, useEffect, Suspense } from "react";
import BackButton from "@/components/BackButton/BackButton";
import { useRouter, useSearchParams } from "next/navigation";
import MapPage from "../map/page";
import { useCourse } from "@/context/CourseContext";
import { getAllCourses } from "@/api/services/courses";

// Client component to handle search params
const SearchParamsHandler = ({ onCourseParam }: { onCourseParam: (course: string | null) => void }) => {
  const searchParams = useSearchParams();
  const courseParam = searchParams.get("course");
  useEffect(() => {
    onCourseParam(courseParam);
  }, [courseParam, onCourseParam]);
  return null;
};

const StartApplication = () => {
  const { selectedCourse, setSelectedCourse } = useCourse(); // Global course state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [firstFiveCourses, setFirstFiveCourses] = useState<Course[]>([]); // First 5 courses
  const [remainingCourses, setRemainingCourses] = useState<Course[]>([]); // Remaining courses
  const [modalSelectedCourse, setModalSelectedCourse] = useState<Course | null>(null); // Course selected from modal
  const [courseParam, setCourseParam] = useState<string | null>(null); // State for course param

  const router = useRouter();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getAllCourses();
        if (Array.isArray(response.data)) {
          setFirstFiveCourses(response.data.slice(0, 5)); // First 5 courses
          setRemainingCourses(response.data.slice(5)); // Remaining courses for modal
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course); // Update global selected course
    setShowWarning(false); // Hide warning
  };

  const handleModalCourseSelect = (course: Course) => {
    setModalSelectedCourse(course); // Update modal-selected course
    setSelectedCourse(course); // Update global selected course
    setIsModalOpen(false); // Close modal
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleStartClick = () => {
    if (!selectedCourse) {
      setShowWarning(true);
      return;
    } else {
      router.push(`/start-application?course=${encodeURIComponent(selectedCourse.name)}`);
    }
  };

  // Redirect to MapPage if courseParam exists
  if (courseParam) {
    return <MapPage />;
  }

  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <SearchParamsHandler onCourseParam={setCourseParam} />
      </Suspense>

      <div className={styles.topHeader}>
        <BackButton />
        <Image
          src="./icons/horizontalLogo.svg"
          alt="Admit Quest"
          width={118}
          height={21}
          priority
        />
      </div>

      <div className={styles.chooseCourseWrapper}>
        <div className={styles.chooseCourseDiv}>
          <div className={styles.chooseCourseTextImgDiv}>
            <Image
              src="./icons/chooseCourse.svg"
              alt="Choose Course"
              width={78}
              height={64}
              priority
            />
            <h3>Whats your preferred course of study?</h3>
            <p>Select the program that best matches your interests!</p>
          </div>

          <div className={styles.courseSelectorDiv}>
            <div className={styles.defaultCourse}>
              {firstFiveCourses.map((course) => (
                <span
                  key={course.id}
                  onClick={() => handleCourseSelect(course)}
                  className={
                    selectedCourse?.id === course.id && !modalSelectedCourse
                      ? styles.choosen
                      : ""
                  }
                >
                  {course.name}
                </span>
              ))}
              <span
                onClick={handleOpenModal}
                className={modalSelectedCourse ? styles.choosen : ""}
              >
                {modalSelectedCourse ? (
                  modalSelectedCourse.name
                ) : (
                  <Image
                    src="./images/moreCourse.svg"
                    alt="More Courses"
                    width={100}
                    height={21}
                  />
                )}
              </span>
            </div>

            <button onClick={handleStartClick}>Start</button>
            <div className={`${styles.courseWarning} ${showWarning ? styles.show : ""}`}>
              <Image
                src="./icons/warningIcon.svg"
                alt="warning course"
                width={24}
                height={24}
              />
              <div className={styles.warningText}>
                <p>Select a Course</p>
                <span>You need to select a course to continue.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SelectCoursePopup
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCourseSelect={handleModalCourseSelect} // Update modal-selected course
        selectedCourse={modalSelectedCourse} // Pass modal-selected course
        courses={remainingCourses} // Pass only remaining courses to modal
      />
    </>
  );
};

export default StartApplication;