"use client";
import React, { useState, useEffect } from "react";
import styles from "./StateSelector.module.scss";
import Image from "next/image";
import Link from "next/link";

interface State {
  state_id: number;
  state_name: string;
  institute_count: number;
}

interface StateSelectorProps {
  selectedStateName: string;
  onStateSelect: (state: string) => void;
  totalCourseWiseStates: State[]; // Array of states
  selectedCourseSlug: string;
  selectedCourseId: string;
  isAddingState?: boolean;
}

const StateSelector: React.FC<StateSelectorProps> = ({
  selectedStateName,
  onStateSelect,
  totalCourseWiseStates,
  selectedCourseSlug,
  selectedCourseId,
  isAddingState,
}) => {
  const [indianStates, setIndianStates] = useState<State[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);

  const stateSlug = selectedStateName.toLowerCase().replace(/\s+/g, "");

  // Update indianStates whenever totalCourseWiseStates changes
  useEffect(() => {
    setIndianStates(totalCourseWiseStates || []);
  }, [totalCourseWiseStates]);

  // Update the current index whenever selectedState changes
  useEffect(() => {
    if (selectedStateName) {
      const index = indianStates.findIndex(
        (state) => state.state_name === selectedStateName
      );
      setCurrentIndex(index);
    }
  }, [selectedStateName, indianStates]);

  // Update local storage whenever currentIndex changes
  useEffect(() => {
    if (currentIndex >= 0 && indianStates[currentIndex]) {
      localStorage.setItem(
        "selectedState",
        JSON.stringify(indianStates[currentIndex])
      );
    }
  }, [currentIndex, indianStates]);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % indianStates.length;
    setCurrentIndex(nextIndex);
    onStateSelect(indianStates[nextIndex].state_name);
  };

  const handlePrevious = () => {
    const prevIndex =
      (currentIndex - 1 + indianStates.length) % indianStates.length;
    setCurrentIndex(prevIndex);
    onStateSelect(indianStates[prevIndex].state_name);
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
        {indianStates[currentIndex]?.state_name || "Select State/UT"}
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

      {isAddingState ? (
        <button className={styles.stateNextButton}>Add</button>
      ) : (
        <Link
          href={`/colleges/${selectedCourseSlug}-${stateSlug}?${selectedCourseId}-${indianStates[currentIndex]?.state_id}`}
          className={`${styles.stateNextButton} ${
            indianStates[currentIndex]?.state_name ? styles.nextStep : ""
          }`}
          style={{
            pointerEvents: !indianStates[currentIndex]?.state_name
              ? "none"
              : "auto",
          }}
        >
          Next
        </Link>
      )}
    </div>
  );
};

export default StateSelector;
