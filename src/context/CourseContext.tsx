"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Course } from "../components/selectCoursePopup/selectCourse";

interface CourseContextProps {
  selectedCourse: Course | null;
  setSelectedCourse: (course: Course) => void;
}

const CourseContext = createContext<CourseContextProps | undefined>(undefined);

export const CourseProvider = ({ children }: { children: ReactNode }) => {
  const [selectedCourse, setSelectedCourseState] = useState<Course | null>(null);

  // Load the selected course from localStorage on initial render
  useEffect(() => {
    const storedCourse = localStorage.getItem("selectedCourse");
    if (storedCourse) {
      setSelectedCourseState(JSON.parse(storedCourse));
    }
  }, []);

  // Update localStorage whenever the selected course changes
  const setSelectedCourse = (course: Course) => {
    setSelectedCourseState(course);
    localStorage.setItem("selectedCourse", JSON.stringify(course));
  };

  return (
    <CourseContext.Provider value={{ selectedCourse, setSelectedCourse }}>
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
