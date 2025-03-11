"use client";
import { useEffect, useState } from "react";
import SplashScreen from "../components/SplashScreen/SplashScreen";
import MainContent from "../components/MainContent/MainContent"; // Created Component

export default function Home() {
  const [showSplashScreen, setshowSplashScreen] = useState(true);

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
      ) : (
        <MainContent />
      )}
    </>
  );
}