"use client";
import { useState, useEffect } from "react";
import CollegeListing from "../components/collegeListing/CollegeListing";
import styles from "../components/collegeListing/CollegeListing.module.scss";
import Image from "next/image";
import BackButton from "@/components/BackButton/BackButton";
import userIcon from "../../../../public/icons/userIcon.svg";
import { useRouter } from "next/navigation";
// import CollegeDetailsModal from "../components/collegeDetailsModal/CollegeDetailsModal";

const CollegesPage = () => {
  const [stateName, setStateName] = useState("");
  const router = useRouter();

  useEffect(() => {
    const storedState = localStorage.getItem("selectedState");
    const localStoredState = JSON.parse(storedState || "{}");
    if (storedState) {
      setStateName(localStoredState.state_name);
    }
  },[]);

  const handleAddState = () => {
    router.push(`/colleges?addState=true`);
  };

  return (
    <div id={styles.collegesPageWrapper}>
      <div className="courseAndUser">
        <BackButton />
        <div className={styles.userLogin}>
          <Image
            src={userIcon}
            alt="user Icon"
            width={32}
            height={32}
            priority
          />
        </div>
      </div>
      <h1 className={styles.selectedStateName}>
        {stateName}&apos;s <span>Best Colleges</span> for you
      </h1>
      <div className={styles.addStateWrap}>
        <button className={styles.addStateButton} onClick={handleAddState}>+ Another State/UT</button>
      </div>
      <CollegeListing />

      {/* <CollegeDetailsModal/> */}
    </div>
  );
};

export default CollegesPage;
