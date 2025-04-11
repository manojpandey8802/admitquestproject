"use client";

import { useState, useEffect } from "react";
import { getSession } from "next-auth/react";
import Image from "next/image";
import booksImage from "../../../public/images/books.png";
import SignupOtpModal from "../AuthForm/SignupOtpModal";
import LogoutButton from "../LogoutButton";
import styles from "./homePage.module.scss";
import Link from "next/link";
import AuthButton from "../authbutton/AuthButton";
import { UserProvider } from "../../context/UserContext";
import { SessionProvider } from "next-auth/react";




const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);


  useEffect(() => {
    const checkSession = async () => {
      const session = await getSession();
      console.log("sessipon mobiel", session?.mobile); // prints mobile number

      setIsLoggedIn(!!session); // Set to true if session exists
    };

    checkSession();
  }, []);

  return (
    <>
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
          <p>Apply. Earn. Get Admitted.</p>
          <Link href="/onboarding" className={styles.findButton}>
            Find Colleges
          </Link>
          {isLoggedIn ? (
            <SessionProvider>
              <UserProvider>
                <LogoutButton />
              </UserProvider>
            </SessionProvider>
          ) : (
            <SessionProvider>
            <UserProvider>
              <AuthButton
                className={styles.alreadyRegister}
                onClick={handleOpenModal}
              />
            </UserProvider>
            </SessionProvider>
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
    </>
  );
};

export default HomePage;
