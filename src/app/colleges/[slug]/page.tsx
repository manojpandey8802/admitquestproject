"use client";
import { useState, useEffect } from "react";
import CollegeListing from "../components/collegeListing/CollegeListing";
import styles from "../components/collegeListing/CollegeListing.module.scss";
import Image from "next/image";
import BackButton from "@/components/BackButton/BackButton";
import userIcon from "../../../../public/icons/userIcon.svg";
import { useRouter } from "next/navigation";
import whiteCheckIcon from "../../../../public/icons/whiteCheck.svg";
import Filters from "../components/filters/Filters";
import Link from "next/link";
import removeStateIcon from "../../../../public/icons/removeState.svg";
import { useUser } from "@/context/UserContext"; 


interface State {
  state_id: number;
  state_name: string;
  state_slug: string;
  institute_count: number;
}

const CollegesPage = () => {
  const [selectedStates, setSelectedStates] = useState<State[]>([]);
  const router = useRouter();
  const { user } = useUser();


  useEffect(() => {
    if (typeof window !== "undefined") {
      // Load selected states from localStorage
      const storedSelectedStates = localStorage.getItem("selectedStates");
      if (storedSelectedStates) {
        setSelectedStates(JSON.parse(storedSelectedStates));
      }
    }
  }, []);

  const handleRemoveState = (stateId: number) => {
    const newSelectedStates = selectedStates.filter(
      (state) => state.state_id !== stateId
    );
    setSelectedStates(newSelectedStates);
    localStorage.setItem("selectedStates", JSON.stringify(newSelectedStates));
  };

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
            href={user?.mobile ? "/profile" : "/login"}
          >
            Login / Profile


            <Image
              src={userIcon}
              alt="user Icon"
              width={32}
              height={32}
              priority
            />
          </Link>
        </div>

        {selectedStates.length > 1 ? (
          <>
            <h1 className={styles.selectedStateName}>Showing Colleges</h1>
            <div className={`${styles.addStateWrap} ${styles.editStateWrap}`}>
              <div className={styles.selectedStatesContainer}>
                {selectedStates.map((state) => (
                  <p key={state.state_id} className={styles.stateSelected}>
                    <span>{state.state_name}</span>
                    <span
                      id={styles.removeState}
                      onClick={() => handleRemoveState(state.state_id)}
                    >
                      <Image
                        alt="remove state"
                        src={removeStateIcon}
                        width={12}
                        height={12}
                      />
                    </span>
                  </p>
                ))}
              </div>
              <button
                className={styles.addStateButton}
                onClick={handleAddState}
              >
                Edit
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 className={styles.selectedStateName}>
              {selectedStates.map((state) => state.state_name).join(", ")}
              &apos;s <span>Best Colleges</span> for you
            </h1>
            <div className={styles.addStateWrap}>
              <button
                className={styles.addStateButton}
                onClick={handleAddState}
              >
                + Another State/UT
              </button>
            </div>
          </>
        )}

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
      <Filters />
    </>
  );
};

export default CollegesPage;
