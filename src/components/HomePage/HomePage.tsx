"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import booksImage from "../../../public/images/books.png";
import SignupOtpModal from "../AuthForm/SignupOtpModal"
import styles from "./homePage.module.scss";
import style from "../AuthForm/signinUp.module.scss"
import Link from "next/link";

const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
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
          <Link href='/onboarding' className={styles.findButton}>Find Colleges</Link>
          <button className={styles.alreadyRegister} onClick={handleOpenModal}>
        Already Registered?
      </button>

      {isModalOpen && <SignupOtpModal isOpen={isModalOpen}  onClose={handleCloseModal} />}

        </div>
      </div>
    </>
  );
};

export default HomePage;
