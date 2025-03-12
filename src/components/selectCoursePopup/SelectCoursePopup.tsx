// import TopHeader from "../TopHeader/TopHeader";
import React, { useState, useEffect } from "react";
import { Course } from "./selectCourse";
import styles from "./selectCoursePopup.module.scss";
import BackButton from "../BackButton/BackButton";

interface CourseSelectorProps {
  courses: Course[];
  onCourseSelect: (course: Course) => void;
  triggerElement: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  selectedCourse: Course | null;
}

export default function SelectCoursePopup({
  courses,
  onCourseSelect,
  triggerElement,
  isOpen,
  onClose,
  selectedCourse,
}: CourseSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState<Course[]>(courses);

  useEffect(() => {
    const filtered = courses.filter((course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);

  if (!isOpen) {
    return <div onClick={onClose}>{triggerElement}</div>;
  }

  return (
    <>
      <div className={styles.modalOverlay}>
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
    </>
  );
}
