"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import Image from "next/image";
import  style  from "../profile/component/profile.module.scss";
import Link from "next/link";
import animationadd from "../../../../public/images/Add.json";
import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });


export default function ProfilePage() {
  const { user, loading } = useUser();
  const router = useRouter();


  

  useEffect(() => {
    if (loading) return; // Wait for loading to complete

    console.log("Full User Object:", user); // Debugging log

    if (!user) {
      console.warn("User data is null. Redirecting to login...");
      router.push("/login");
      return;
    }

    const { mobile, name, email, course_id } = user;

    // Check if mobile is missing
    if (!mobile) {
      console.warn("Mobile number is missing. Redirecting to login...");
      router.push("/login");
      return;
    }

    // Check if profile is incomplete
    if (!name || !email || !course_id) {
      console.warn("Incomplete profile. Redirecting to complete profile...");
      return;
    }

    // If profile is complete, do nothing and stay on the profile page
  }, [user, loading, router]);

  if (loading) {
    return <p>Loading profile...</p>;
  }

  if (!user) {
    return <p>No profile data available. Redirecting...</p>;
  }

  return (
    <>
       <div className={style.topHeader}>
       {user?.mobile && (
          <Image
            src="/icons/profileIcon.svg"
            alt="Admit Quest"
            width={40}
            height={40}
            priority
          />
        )}
        <Image
          src="./icons/horizontalLogo.svg"
          alt="Admit Quest"
          width={118}
          height={21}
          priority
        />
      </div>

      <div className={style.profilewrapper}>
         <p className={style.profilename}>Hi, {user.name}</p>
         <h2>Let’s Get You Admitted!</h2>
         <Link href="/applications" className={style.profileLink}>
            <p style={{ cursor: "pointer" }}>View my Applications &gt;</p>
          </Link>
       
       <div className={style.logowrapper}>
       <DynamicLottie animationData={animationadd} loop={false}/>
       </div>
         
          <div className={style.profilemidwrapper}>
           
          
            <div className={style.newapplication_wrap}>
              <Link href="/start-application" className={style.newapplication}>
                Start New Application
              </Link>
            </div>
          </div>
      </div>
    </>
  );
}
