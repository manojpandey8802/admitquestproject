"use client";
import Image from "next/image";
import styles from "./startApplication.module.scss";
import SelectCoursePopup from "@/components/SelectCoursePopup/SelectCoursePopup";
import { Course } from "@/components/SelectCoursePopup/selectCourse";
import { useState } from "react";
import BackButton from "@/components/BackButton/BackButton";
import { useRouter, useSearchParams } from "next/navigation"; // Import useRouter and useSearchParams
import MapPage from "../map/page"; // Import the MapPage component

const StartApplication = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter(); // Initialize router
  const searchParams = useSearchParams(); // Get query parameters

  const courseParam = searchParams.get("course"); // Get the 'course' query parameter

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleStart = () => {
    if (selectedCourse) {
      router.push(`/start-application?course=${encodeURIComponent(selectedCourse.name)}`);
    } else {
      alert("Please select a course before proceeding.");
    }
  };

  // If the course query parameter exists, render the MapPage
  if (courseParam) {
    return <MapPage selectedCourse={courseParam} />;
  }

  return (
    <>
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
              <span className={styles.choosen}>MBA/PGDM</span>
              <span>BTech</span>
              <span>BSc</span>
              <span>MSc</span>
              <span>BCom</span>
              <span
                onClick={handleOpenModal}
                className={selectedCourse ? styles.choosen : ""}
              >
                {selectedCourse ? (
                  selectedCourse.name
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
            <button onClick={handleStart}>Start</button> {/* Add onClick handler */}
          </div>
        </div>
      </div>

      <SelectCoursePopup
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCourseSelect={handleCourseSelect}
        selectedCourse={selectedCourse} // Pass selectedCourse prop
      />
    </>
  );
};

export default StartApplication;