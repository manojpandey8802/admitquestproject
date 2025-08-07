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
import ChatButton from "../../components/ChatButton";
import { signOut, useSession } from "next-auth/react"; 



const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const { data: session, status} = useSession();
  const token = session?.accessToken;

  console.log('session', token);
  useEffect(() => {
    if (status === "authenticated" && !token) {
      signOut({ redirect: false }); // Use redirect: false to prevent page refresh
    }
  }, [status, token]);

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
        <Link href="/start-application" className={styles.findButton}>
          Find Colleges
          <Image src={nextArrowIcon} alt="Next Arrow" width={24} height={24} />
        </Link>

        <ChatButton smallButton=""/>


        {/* If mobile exists, show logout button, else show auth button */}
        {status === "authenticated" ? (
            <LogoutButton showIcon={false}  />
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
      <p className={styles.copyrightMobile}>Copyright © 2025 SET EDUCATION TECHNOLOGY PRIVATE LIMITED All rights reserved</p>

      </div>

    </div>
  );
};

export default HomePage;
