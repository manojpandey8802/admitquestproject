"use client";
import { useState } from "react";
import MapChart from "./components/mapDetails/MapChart";
import styles from "./components/mapDetails/MapChart.module.scss";
import BackButton from "@/components/BackButton/BackButton";
import Image from "next/image";
import StateSelector from "./components/stateSelector/StateSelector";


const MapPage = () => {
  const [selectedState, setSelectedState] = useState("");

  const handleStateSelect = (state: string) => {
    setSelectedState(state);
  };

  return (
    <>
      <div className={styles.topHeader}>
        <BackButton />
        <div className={styles.courseAndUser}>
          <span className={styles.choosedCourse}>MBA/PGDM</span>

          <div className={styles.userLogin}>
            <Image
              src="./userIcon.svg"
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
        <MapChart selectedState={selectedState} />
      </div>
      <div>
        <StateSelector
          selectedState={selectedState}
          onStateSelect={handleStateSelect}
        />
        {/* <h2>Selected State: {selectedState}</h2> */}
      </div>
    </>
  );
};

export default MapPage;
