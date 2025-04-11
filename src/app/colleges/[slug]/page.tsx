"use client";
import { useState, useEffect, useCallback } from "react";
import CollegeListing from "../components/collegeListing/CollegeListing";
import styles from "../components/collegeListing/CollegeListing.module.scss";
import Image from "next/image";
import BackButton from "@/components/BackButton/BackButton";
import userIcon from "../../../../public/icons/userIcon.svg";
import { useRouter } from "next/navigation";
import whiteCheckIcon from "../../../../public/icons/whiteCheck.svg";
import Filters from "../components/filters/Filters";
import Link from "next/link";

const CollegesPage = () => {
  const [stateName, setStateName] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Get URL parameters from the current URL
    const pathname = window.location.pathname;
    const parts = pathname.split("/colleges/");

    if (parts.length > 1) {
      const queryPart = parts[1];
      setStateName(queryPart);
    }
  }, []);

  // Recursive function to get state name from localStorage
  const getStateNameFromStorage = useCallback((attempts = 0, maxAttempts = 10, delay = 100) => {
    try {
      const storedState = localStorage.getItem("selectedState");
      if (storedState) {
        const localStoredState = JSON.parse(storedState);
        if (localStoredState && localStoredState.state_name) {
          setStateName(localStoredState.state_name);
          return true; // Success
        }
      }
      
      // If we haven't found the state name yet and haven't exceeded max attempts
      if (attempts < maxAttempts) {
        setTimeout(() => {
          getStateNameFromStorage(attempts + 1, maxAttempts, delay);
        }, delay);
        return false; // Still trying
      } else {
        console.log(`Failed to get state name after ${maxAttempts} attempts`);
        return false; // Failed after max attempts
      }
    } catch (error) {
      console.error("Error in getStateNameFromStorage:", error);
      return false; // Error occurred
    }
  }, []);

  useEffect(() => {
    // Start the recursive function to get state name
    getStateNameFromStorage();
  }, [getStateNameFromStorage]);

  const handleAddState = () => {
    router.push(`/colleges?addState=true`);
  };

  return (
    <>
    <div id={styles.collegesPageWrapper}>
      <div className="courseAndUser">
        <BackButton />
        <Link 
        className={styles.userLogin}
        href="/login">
          <Image
            src={userIcon}
            alt="user Icon"
            width={32}
            height={32}
            priority
          />
        </Link>
      </div>
      <h1 className={styles.selectedStateName}>
        {stateName}&apos;s <span>Best Colleges</span> for you
      </h1>
      <div className={styles.addStateWrap}>
        <button className={styles.addStateButton} onClick={handleAddState}>+ Another State/UT</button>
      </div>
      <CollegeListing />


      <div id={styles.applicationFormDiv}>
        <div className={styles.totalApplicationInfo}>
          <span>
          2 Colleges Added
            <Image
              src={whiteCheckIcon}
              alt="Application Form"
              width={14}
              height={14}
              />
          </span>
          <p>Saved ₹1250 in Total</p>
        </div>
        <button>Application Form</button>
      </div>
    </div>
      <Filters/>
    </>
  );
};

export default CollegesPage;
