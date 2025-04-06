"use client";
import { useEffect, useState } from "react";
import SplashScreen from "../components/splashScreen/SplashScreen";
import HomePage from "@/components/HomePage/HomePage";

import type { AppProps } from "next/app";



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
        <HomePage />
      )}
    </>
  );
}