"use client";
import React, { useState, useEffect } from "react";
import styles from "./StateSelector.module.scss";
import Image from "next/image";
import Link from "next/link";
import { useStates } from '@/context/StateContext';


interface State {
  state_id: number;
  state_name: string;
  state_slug: string;
  institute_count: number;
}

interface StateSelectorProps {
  selectedStateName: string;
  onStateSelect: (state: string) => void;
  totalCourseWiseStates: State[]; // Array of states
  selectedCourseSlug: string;
  selectedCourseId: string;
  isAddingState?: boolean;
  onAddState?: () => void;
  canAddMoreStates?: boolean;
  selectedStates?: State[];
}

const StateSelector: React.FC<StateSelectorProps> = ({
  selectedStateName,
  onStateSelect,
  totalCourseWiseStates,
  selectedCourseSlug,
  isAddingState,
  onAddState,
  canAddMoreStates = true,
  selectedStates = [],
}) => {
  const [indianStates, setIndianStates] = useState<State[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [isAddButtonEnabled, setIsAddButtonEnabled] = useState(false);
  const { setStates } = useStates();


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
      setStates([indianStates[currentIndex]]);
    }
  }, [currentIndex, indianStates, setStates]);

  // Check if the current state is already selected
  useEffect(() => {
    if (currentIndex >= 0 && indianStates[currentIndex]) {
      const isAlreadySelected = selectedStates.some(
        (state) => state.state_id === indianStates[currentIndex].state_id
      );
      setIsAddButtonEnabled(!isAlreadySelected && canAddMoreStates);
    } else {
      setIsAddButtonEnabled(false);
    }
  }, [currentIndex, indianStates, selectedStates, canAddMoreStates]);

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

  const handleAddState = () => {
    if (onAddState && isAddButtonEnabled) {
      onAddState();
    }
  };

  if(isAddingState && !canAddMoreStates) {
    return false;
  }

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
        {/* { canAddMoreStates ? (
          <button onClick={handleAddState} className={styles.addStateButton}>
            Add State
          </button>
        ) : (
          <span>{indianStates[currentIndex]?.state_name || "Select State/UT"}</span>
        )} */}
         
          <span>{indianStates[currentIndex]?.state_name || "Select State/UT"}</span>
        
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
        <button 
          className={`${styles.stateNextButton} ${isAddButtonEnabled ? styles.active : ''}`}
          onClick={handleAddState}
          disabled={!isAddButtonEnabled}
        >
          Add
        </button>
      ) : (
        <Link
          href={`/colleges/${selectedCourseSlug}-${indianStates[currentIndex]?.state_slug}`}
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
