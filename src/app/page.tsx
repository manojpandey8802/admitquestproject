"use client";
import { useEffect, useState } from "react";
import SplashScreen from "../components/splashScreen/SplashScreen";
import HomePage from "../components/HomePage/HomePage";
import UserHomePage from "../components/HomePage/userHome"; // Import this
import { useSession } from "next-auth/react"; 

export default function Home() {
  const [showSplashScreen, setshowSplashScreen] = useState(true);
  const { status } = useSession(); // We're only using 'status'

  useEffect(() => {
    const timer = setTimeout(() => {
      setshowSplashScreen(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showSplashScreen ? (
        <SplashScreen />
      ) : status === "authenticated" ? (
        <UserHomePage />
      ) : (
        <HomePage />
      )}
    </>
  );
}