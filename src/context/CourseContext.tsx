"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Course } from "../components/selectCoursePopup/selectCourse";
import { getAllCourses } from "@/api/services/courses";

interface CourseContextProps {
  selectedCourse: Course | null;
  setSelectedCourse: (course: Course) => void;
  courses: Course[]; // Add courses to the context
}

const CourseContext = createContext<CourseContextProps | undefined>(undefined);

export const CourseProvider = ({ children }: { children: ReactNode }) => {
  const [selectedCourse, setSelectedCourseState] = useState<Course | null>(null);
  const [courses, setCourses] = useState<Course[]>([]); // State to store courses

  // Load the selected course from localStorage on initial render
  useEffect(() => {
    const storedCourse = localStorage.getItem("selectedCourse");
    if (storedCourse) {
      setSelectedCourseState(JSON.parse(storedCourse));
    }
  }, []);

  // Fetch courses from API
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getAllCourses();
        if (Array.isArray(response.data)) {
          setCourses(response.data); // Populate courses
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  // Update localStorage whenever the selected course changes
  const setSelectedCourse = (course: Course) => {
    setSelectedCourseState(course);
    localStorage.setItem("selectedCourse", JSON.stringify(course));
  };

  return (
    <CourseContext.Provider value={{ selectedCourse, setSelectedCourse, courses }}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourse = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error("useCourse must be used within a CourseProvider");
  }
  return context;
};
