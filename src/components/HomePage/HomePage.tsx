"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import booksImage from "../../../public/images/books.png";
import SignupOtpModal from "../AuthForm/SignupOtpModal";
import LogoutButton from "../LogoutButton";
import styles from "./homePage.module.scss";
import Link from "next/link";
import AuthButton from "../authbutton/AuthButton";
import { useSession } from "next-auth/react";
import { getUserProfile } from "@/api/services/auth";

const HomePage = () => {
  const { data: session, status } = useSession();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userExists, setUserExists] = useState<boolean | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  useEffect(() => {
    const checkUser = async () => {
      if (status === "loading") return; // Wait for session to load

      if (!session || !("accessToken" in session)) {
        console.warn("No session or access token. User is not logged in.");
        setUserExists(false);
        setLoading(false);
        return;
      }

      try {
        const accessToken = session.accessToken as string; // Explicitly cast accessToken
        const response = await getUserProfile(accessToken);

        console.log("User profile response:", response);

        if (response.success && response.data) {
          setUserExists(true); // User exists
        } else {
          setUserExists(false); // User does not exist
          setError(response.message || "An unknown error occurred");
        }
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("An unknown error occurred");
        }
        setUserExists(false);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, [session, status]);

  if (loading) {
    return <p>Loading...</p>; // Show a loading state while checking
  }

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
          {userExists ? (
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
          {error && <p>Error: {error}</p>}
        </div>
      </div>
    </>
  );
};

export default HomePage;
