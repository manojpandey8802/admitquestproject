"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import booksImage from "../../../public/images/books.png";
import SignupOtpModal from "../AuthForm/SignupOtpModal";
import LogoutButton from "../LogoutButton";
import styles from "./homePage.module.scss";
import Link from "next/link";
import AuthButton from "../authbutton/AuthButton";
import nextArrowIcon from "../../../public/icons/collegeCardArrow.svg";
import { useUser } from "@/context/UserContext"; 
import { signOut, useSession } from "next-auth/react"; 



const HomePage = () => {
  const { user } = useUser();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const { data: session, status} = useSession();
  const token = session?.accessToken;
  console.log("Access Token:", status); // Access the accessToken

  
  useEffect(() => {
    // Sign out if the user doesn't have a mobile number
    if (user && !user.mobile) {
      signOut(); 
    }
  }, [user]);

  return (
    <div className={styles.HomePage}>
      <Image
        className={styles.booksImage}
        src={booksImage}
        alt="Books Images"
        height={398}
        priority
      />
      <div className={styles.BottomWrapper}>
        <Image
          src="./icons/admitQuestLogoWithText.svg"
          alt="Admit Quest Logo"
          width={108}
          height={80}
          priority
        />
       <p>One Platform. Every College. Zero Stress.</p>
        <Link href="/onboarding" className={styles.findButton}>
          Find Colleges
          <Image src={nextArrowIcon} alt="Next Arrow" width={24} height={24} />
        </Link>

        {/* If mobile exists, show logout button, else show auth button */}
        {user?.mobile ? (
          <LogoutButton />
        ) : (
          <AuthButton
            className={styles.alreadyRegister}
            onClick={handleOpenModal}
          />
        )}

        {isModalOpen && (
          <SignupOtpModal
            mobile=""
            step={1}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
};

export default HomePage;
