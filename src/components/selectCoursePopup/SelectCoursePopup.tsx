import React, { useState, useEffect } from "react";
import { Course } from "./selectCourse";
import styles from "./selectCoursePopup.module.scss";
import BackButton from "../BackButton/BackButton";

interface SelectCoursePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onCourseSelect: (course: Course) => void;
  selectedCourse: Course | null; // Add selectedCourse prop
}

const SelectCoursePopup: React.FC<SelectCoursePopupProps> = ({
  isOpen,
  onClose,
  onCourseSelect,
  selectedCourse, // Destructure selectedCourse prop
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    // Fetch or define the courses data here
    const fetchedCourses: Course[] = [
      { id: 1, name: "BTech/BE" },
      { id: 2, name: "BPharma" },
      { id: 3, name: "BSc" },
      { id: 4, name: "BA" },
      { id: 5, name: "Mcom" },
      { id: 6, name: "Mcom" },
      { id: 7, name: "Mcom" },
      { id: 8, name: "Mcom" },
      { id: 9, name: "Mcom" },
      { id: 10, name: "Mcom" },
      { id: 11, name: "BPharma" },
      { id: 12, name: "BPharma" },
      { id: 13, name: "BPharma" },
      { id: 14, name: "BPharma" },
      { id: 15, name: "Nayan" },
    ];
    setCourses(fetchedCourses);
    setFilteredCourses(fetchedCourses);
  }, []);

  useEffect(() => {
    const filtered = courses.filter((course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);

  if (!isOpen) return null;

  return (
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
  );
};

export default SelectCoursePopup;