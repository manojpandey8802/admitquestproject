"use client";
import {useState } from "react";
import Image from "next/image";
import booksImage from "../../../public/images/books.png";
import SignupOtpModal from "../AuthForm/SignupOtpModal"
import styles from "./homePage.module.scss";
import Link from "next/link";
import AuthProvider from "../authprovider/AuthProvider";
import AuthButton from "../authbutton/AuthButton";
import { signOut } from "next-auth/react";


const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const [mobile, setMobile] = useState(""); // Ensure mobile state exists


  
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
          <AuthProvider>
            <AuthButton
              className={styles.alreadyRegister}
              onClick={handleOpenModal}
            />
          </AuthProvider>


    

      {isModalOpen && (
          
            <SignupOtpModal step={1}  mobile={mobile}  isOpen={isModalOpen} onClose={handleCloseModal} />
         
        )}
   


        </div>
      </div>
    </>
  );
};

export default HomePage;
