"use client";

import React, { useState, useEffect } from "react";
import styles from "./StateSelector.module.scss";
import Image from "next/image";

interface StateSelectorProps {
  selectedState: string;
  onStateSelect: (state: string) => void;
}

const StateSelector: React.FC<StateSelectorProps> = ({
  selectedState,
  onStateSelect,
}) => {
  const indianStates = [
    "Andaman and Nicobar Islands",
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chandigarh",
    "Chhattisgarh",
    "Delhi",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jammu and Kashmir",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Ladakh",
    "Lakshadweep",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Puducherry",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal"
  ];

  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [hasUserInteracted, setHasUserInteracted] = useState<boolean>(false);

  useEffect(() => {
    if (selectedState) {
      setCurrentIndex(indianStates.indexOf(selectedState));
    }
  }, [selectedState]);

  const handleNext = () => {
    setHasUserInteracted(true);
    const nextIndex = (currentIndex + 1) % indianStates.length;
    setCurrentIndex(nextIndex);
    onStateSelect(indianStates[nextIndex]);
  };

  const handlePrevious = () => {
    setHasUserInteracted(true);
    const prevIndex =
      (currentIndex - 1 + indianStates.length) % indianStates.length;
    setCurrentIndex(prevIndex);
    onStateSelect(indianStates[prevIndex]);
  };

  return (
    <div className={styles.stateSelector}>
      <button onClick={handlePrevious} className={styles.arrowButton}>
        <Image
          src="./arrowUp.svg"
          alt="arrow up"
          width={32}
          height={32}
          priority
        />
      </button>
      <div className={styles.selectedState}>
        {!hasUserInteracted ? "Select State/UT" : indianStates[currentIndex]}
      </div>
      <button onClick={handleNext} className={styles.arrowButton}>
        <Image
          src="./arrowDown.svg"
          alt="arrow up"
          width={32}
          height={32}
          priority
        />
      </button>

      <button className={styles.stateNextButton}>Next</button>
    </div>
  );
};

export default StateSelector;
