import React, { useState, useEffect } from "react";
import { Course } from "../selectCoursePopup/selectCourse";
import styles from "./selectCoursePopup.module.scss";
import BackButton from "../BackButton/BackButton";
import {usePathname } from "next/navigation";

interface SelectCoursePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onCourseSelect: (course: Course) => void;
  selectedCourse: Course | null;
  courses: Course[];
}

const SelectCoursePopup: React.FC<SelectCoursePopupProps> = ({
  isOpen,
  onClose,
  onCourseSelect,
  selectedCourse,
  courses = [], // Accept courses as a prop
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const pathname = usePathname();


  useEffect(() => {
    setFilteredCourses(courses); // Initialize with the passed courses
  }, [courses]);

  useEffect(() => {
    const filtered = courses.filter((course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);

  if (!isOpen) return null;
  const overlayClass = `${styles.modalOverlay} ${pathname === "/completeprofile" ? styles.completeprofilecourse : ""}`;

  console.log("pvelayskj", overlayClass)
  return (
    <div className={overlayClass}>
      <div className={styles.modalContent}>
        <div className={styles.topHeader}>
          <BackButton onClick={onClose} />
          <p>Select Course</p>
        </div>
        <div className={styles.SearchBoxDiv}>
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <ul className={styles.courseList}>
          {filteredCourses.map((course) => (
            <li
              key={course.id}
              onClick={() => {
                onCourseSelect(course);
                onClose();
              }}
              className={`${styles.courseItem} ${
                selectedCourse?.id === course.id ? styles.selected : ""
              }`}
            >
              {course.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SelectCoursePopup;