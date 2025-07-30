"use client";
import styles from "../collegePage.module.scss";
import { useState, useEffect } from "react";
import SelectCoursePopup from "../../../components/selectCoursePopup/SelectCoursePopup";
import { useCourse } from "@/context/CourseContext";
import { Course } from "../../../components/selectCoursePopup/selectCourse"; // Import the Course type
import Image from "next/image";
import arrowIcon from "../../../../public/icons/arrow.svg";


export default function CourseSelection({
  courses = [],
  initialCourseSlug,
  onCourseChange,
  isSecondSection,
}: {
  courses: Course[];
  initialCourseSlug?: string;
  onCourseChange?: (course: Course) => void;
  isSecondSection: boolean
}) {
  const { selectedCourse, setSelectedCourse } = useCourse();
  const [isModalOpen, setIsModalOpen] = useState(false);
  

  // Set course from URL on mount
  useEffect(() => {
    if (initialCourseSlug && courses.length > 0) {
      const found = courses.find((c) => c.slug === initialCourseSlug);
      if (found) {
        setSelectedCourse(found);
        localStorage.setItem("selectedCourse", JSON.stringify(found));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCourseSlug, courses]);

  const handleOpenModal = () => {
    if (typeof window !== "undefined") {
      const border = document.getElementById("desktopModeBorder");
      if (border) {
        border.scrollTo({ top: 0});
      }
    }
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Handle course selection from modal
  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    localStorage.setItem("selectedCourse", JSON.stringify(course));
    if (onCourseChange) onCourseChange(course);
    setIsModalOpen(false);
  };

  return (
    <>
      <div id={styles.courseSelectionWrapper} className={`${isSecondSection ? styles.courseSelectionWrapClass : ""}`}>
        <p className={`${isSecondSection ? styles.displayNone : ""}`}>Course you&apos;re applying for</p>
        <span className={`${styles.choosedCourse} ${isSecondSection ? styles.choosedCourseSecond : ""}`} onClick={handleOpenModal}>
          {selectedCourse?.name || "Select a Course"}
          <Image
          src={arrowIcon}
          alt="arrow"
          width={20}
          height={20}
          />
        </span>
      </div>
      <SelectCoursePopup
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCourseSelect={handleCourseSelect}
        selectedCourse={selectedCourse}
        courses={courses}
      />
    </>
  );
}
