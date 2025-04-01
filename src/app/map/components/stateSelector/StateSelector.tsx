"use client";

import React, { useState, useEffect } from "react";
import styles from "./StateSelector.module.scss";
import Image from "next/image";
import { getAllStates } from "@/api/services/states";

interface State {
  id: number;
  name: string;
}

interface StateSelectorProps {
  selectedState: string;
  onStateSelect: (state: string) => void;
}

const StateSelector: React.FC<StateSelectorProps> = ({
  selectedState,
  onStateSelect,
}) => {
  const [indianStates, setIndianStates] = useState<State[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await getAllStates();
        console.log("Fetched states:", response.data); // Log the response
        if (Array.isArray(response.data)) {
          setIndianStates(response.data);
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };
    fetchStates();
  }, []);

  useEffect(() => {
    if (selectedState) {
      const index = indianStates.findIndex(
        (state) => state.name === selectedState
      );
      setCurrentIndex(index);
    }
  }, [selectedState, indianStates]);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % indianStates.length;
    setCurrentIndex(nextIndex);
    onStateSelect(indianStates[nextIndex].name);
  };

  const handlePrevious = () => {
    const prevIndex =
      (currentIndex - 1 + indianStates.length) % indianStates.length;
    setCurrentIndex(prevIndex);
    onStateSelect(indianStates[prevIndex].name);
  };

  return (
    <div className={styles.stateSelector}>
      <button onClick={handlePrevious} className={styles.arrowButton}>
        <Image
          src="./icons/arrowUp.svg"
          alt="arrow up"
          width={32}
          height={32}
          priority
        />
      </button>
      <div className={styles.selectedState}>
        {indianStates[currentIndex]?.name || "Select State/UT"}
      </div>
      <button onClick={handleNext} className={styles.arrowButton}>
        <Image
          src="./icons/arrowDown.svg"
          alt="arrow down"
          width={32}
          height={32}
          priority
        />
      </button>

      <button
        className={`${styles.stateNextButton} ${
          indianStates[currentIndex]?.name ? styles.nextStep : ""
        }`}
        disabled={!indianStates[currentIndex]?.name} // Disable the button if no state is selected
      >
        Next
      </button>
    </div>
  );
};

export default StateSelector;
