"use client";
import Image from "next/image";
import styles from "./startApplication.module.scss";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useState } from "react";
import BackButton from "@/components/BackButton/BackButton";

const StartApplication = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setShowWarning(false); // Hide warning when a course is selected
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
    }
    // Add your start application logic here
    console.log("Starting application with course:", selectedCourse);
  };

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
        onCourseSelect={handleCourseSelect}
        selectedCourse={selectedCourse}
      />
    </>
  );
};

export default StartApplication;