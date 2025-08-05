"use client";
import Image from "next/image";
import styles from "./startApplication.module.scss";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCourse } from "@/context/CourseContext";
import Link from "next/link";
import nextArrowIcon from "../../../public/icons/arrow.svg";
import BackIcon from '../../../public/icons/backButton.svg';
import HowthisWork from "@/components/howThisWork/HowthisWork";
import howitworkIcon from "../../../public/icons/howitworkIcon.svg";
import AIChatButton from "@/components/AIChatButton/aichat";

const StartApplication = () => {
  const { selectedCourse, setSelectedCourse, courses } = useCourse(); // Use courses from context
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [howItWorkModalOpen, setHowItWorkModalOpen] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [modalSelectedCourse, setModalSelectedCourse] = useState<Course | null>(null); // Course selected from modal

  const router = useRouter();

  useEffect(() => {
    if (courses.slice(5).some(course => course.id === selectedCourse?.id)) {
      setModalSelectedCourse(selectedCourse);
    }
  }, [selectedCourse, courses]); // Only run when selectedCourse or courses changes

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course); // Update global selected course
    setShowWarning(false); // Hide warning
    setModalSelectedCourse(null);
  };

  const handleModalCourseSelect = (course: Course) => {
    setModalSelectedCourse(course); // Update modal-selected course
    setSelectedCourse(course); // Update global selected course
    setIsModalOpen(false); // Close modal
  };

  const handleHowItWorkOpenModal = () => {
    setHowItWorkModalOpen(true);
  };

  const handleHowItWorkCloseModal = () => {
    setHowItWorkModalOpen(false);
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
      router.push(
        `/colleges?course=${encodeURIComponent(selectedCourse.slug)}-${selectedCourse.id}`
      );
    }
  };

  return (
    <>
      <div className={styles.topHeader}>
        <Link href="/onboarding" className="backButton">
          <Image
            src={BackIcon}
            alt="Back to Course page"
            width={24}
            height={24}
          />
        </Link>
        <Image
          src="./icons/horizontalLogo.svg"
          alt="Admit Quest"
          width={118}
          height={21}
          priority
        />
        <AIChatButton />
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
              {courses.slice(0, 5).map((course) => (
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
                  <p>{modalSelectedCourse.name}
                  <Image src={nextArrowIcon} alt="Next Arrow" width={24} height={24} />
                  </p>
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

            <Link
              onClick={(e) => {
                e.preventDefault();
                handleStartClick();
              }}
              href={`/colleges?course=${selectedCourse ? encodeURIComponent(selectedCourse.slug) : ''}-${selectedCourse ? selectedCourse.id : ''}`}
            >
              Start
            </Link>

            <div
              className={`${styles.courseWarning} ${
                showWarning ? styles.show : ""
              }`}
            >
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
            <button onClick={handleHowItWorkOpenModal} className={styles.howItWorksButton}>
              How it Works
              <Image
              src={howitworkIcon}
              alt="How it works"
              width={12}
              height={12}
              />
            </button>
        </div>
      </div>
      <HowthisWork
        isOpen={howItWorkModalOpen}
        onClose={handleHowItWorkCloseModal}
      />
      <SelectCoursePopup
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCourseSelect={handleModalCourseSelect} // Update modal-selected course
        selectedCourse={selectedCourse} // Pass modal-selected course
        courses={courses.slice(5)} // Pass only remaining courses to modal
      />
    </>
  );
};

export default StartApplication;
