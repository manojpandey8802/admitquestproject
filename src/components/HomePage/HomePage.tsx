"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import booksImage from "../../../public/images/books.png";
import SignupOtpModal from "../AuthForm/SignupOtpModal";
import LogoutButton from "../LogoutButton";
import styles from "./homePage.module.scss";
import Link from "next/link";
import AuthButton from "../authbutton/AuthButton";
import { useUser } from "@/context/UserContext"; 
import { signOut } from "next-auth/react"; 

const HomePage = () => {
  const { user } = useUser();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  useEffect(() => {
    if (user && !user.mobile) {
      signOut(); 
    }
    if (user) {
      setLoading(true); 
    }
  }, [user]);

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

          {/* ✅ If mobile exists show logout, else show auth */}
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
    </>
  );
};

export default HomePage;
