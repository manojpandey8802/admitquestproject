import React, { useState, useEffect } from "react";
import { Course } from "./selectCourse";
import styles from "./selectCoursePopup.module.scss";
import BackButton from "../BackButton/BackButton";
import { getAllCourses } from "@/api/services/courses";
import { useCourse } from "@/context/CourseContext";

interface SelectCoursePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onCourseSelect: (course: Course) => void;
  selectedCourse: Course | null;
}

const SelectCoursePopup: React.FC<SelectCoursePopupProps> = ({
  isOpen,
  onClose,
  onCourseSelect,
}) => {
  const { selectedCourse, setSelectedCourse } = useCourse(); // No changes needed
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getAllCourses();
        console.log("Fetched courses:", response.data); // Log the response
        if (Array.isArray(response.data)) {
          setCourses(response.data);
          setFilteredCourses(response.data);
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  useEffect(() => {
    const filtered = courses.filter((course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course); // Update context
    onCourseSelect(course);
    onClose();
  };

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
              onClick={() => handleCourseClick(course)}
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