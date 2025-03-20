"use client"
import Image from "next/image";
import styles from "./chooseCourse.module.scss";
import SelectCoursePopup from "@/components/SelectCoursePopup/SelectCoursePopup";
import { Course } from "@/components/SelectCoursePopup/selectCourse";
import { useState } from "react";
import BackButton from "@/components/BackButton/BackButton";

const courses: Course[] = [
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

const ChooseCourse = () => {
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
  
    const handleCourseSelect = (course: Course) => {
      setSelectedCourse(course);
    };
  
    const handleOpenModal = () => {
      setIsModalOpen(true);
    };
  
    const handleCloseModal = () => {
      setIsModalOpen(false);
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
  
              <button>Start</button>
            </div>
          </div>
        </div>
  
        <SelectCoursePopup
          courses={courses}
          onCourseSelect={handleCourseSelect}
          triggerElement={<p></p>}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          selectedCourse={selectedCourse}
        />
      </>
    );
  };
  
  export default ChooseCourse;