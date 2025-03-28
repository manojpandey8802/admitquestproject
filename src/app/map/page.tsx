"use client";
import { useState } from "react";
import MapChart from "./components/mapDetails/MapChart";
import styles from "./components/mapDetails/MapChart.module.scss";
import BackButton from "@/components/BackButton/BackButton";
import Image from "next/image";
import StateSelector from "./components/stateSelector/StateSelector";
import SelectCoursePopup from "@/components/SelectCoursePopup/SelectCoursePopup";
import { useCourse } from "@/context/CourseContext";

interface MapPageProps {
  selectedCourseProp: string;
}

const MapPage: React.FC<MapPageProps> = ({ selectedCourseProp }) => {
  const { selectedCourse } = useCourse(); // Use context
  const [selectedState, setSelectedState] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStateSelect = (state: string) => {
    setSelectedState(state);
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
        <div className={styles.courseAndUser}>
          <span className={styles.choosedCourse} onClick={handleOpenModal}>
            {selectedCourse?.name}
          </span>
          <div className={styles.userLogin}>
            <Image
              src="./icons/userIcon.svg"
              alt="user Icon"
              width={32}
              height={32}
              priority
            />
          </div>
        </div>
      </div>
      <p className={styles.choosedState}>Select preferred State/UT</p>
      <div className={styles.mapContainer}>
        <div className={styles.topFade}></div>
        <MapChart 
        selectedState={selectedState}
        onStateClick={handleStateSelect} />
        <div className={styles.bottomFade}></div>
      </div>
      <div>
        <StateSelector
          selectedState={selectedState}
          onStateSelect={handleStateSelect}
        />
      </div>

      <SelectCoursePopup
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCourseSelect={() => {}}
        selectedCourse={null}
      />
    </>
  );
};

export default MapPage;
