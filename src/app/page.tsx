"use client";
import { useEffect, useState } from "react";
import SplashScreen from "../components/splashScreen/SplashScreen";
import HomePage from "../components/HomePage/HomePage";
import UserHomePage from "../components/HomePage/userHome"; // Import this
import { useSession } from "next-auth/react"; 
import ClientRouteTracker from "../../src/app/ClientRouteTracker";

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
     <ClientRouteTracker />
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