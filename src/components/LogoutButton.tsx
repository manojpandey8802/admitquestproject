'use client';
import React, {useState} from "react";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import dynamic from "next/dynamic";
import animationLogout from "../../public/images/Logout.json";
import Style  from "../app/(User Dashboard)/profile/component/profile.module.scss";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });

const LogoutButton = ({ showText = true, showIcon = true }) => {
  const { status } = useSession();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (status !== "authenticated") return null;

  const handleLogout = async () => {
    setIsLoggingOut(true); // Show animation
    localStorage.clear();
    setTimeout(async () => {
      await signOut({ 
        callbackUrl: `${process.env.NEXT_PUBLIC_APP_BASE_URL || '/'}`  // Use this for client-side redirect
      });
    }, 2000);
  };

  return (
    <>
      {isLoggingOut ? (
        // Fullscreen Lottie animation
        <div className={Style.LogOutScreen}
        >
          <DynamicLottie animationData={animationLogout} loop={false} />
          <h4>Logging Out</h4>
        </div>
      ) : (
        <div 
          onClick={handleLogout} 
          style={{ display: "flex", alignItems: "center", cursor: "pointer", gap: "8px", width: "100%" }}
        >
          {showIcon && (
            <Image
              src="/icons/logout.svg"
              alt="Logout"
              width={20}
              height={20}
              priority
            />
          )}
          {showText && <p>Logout</p>}
        </div>
      )}
    </>
  );
};


export default LogoutButton;
