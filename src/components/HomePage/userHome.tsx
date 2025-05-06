"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import Image from "next/image";
import  style  from "../../app/(User Dashboard)/profile/component/profile.module.scss";
import Link from "next/link";
import animationadd from "../../../public/images/Add.json";
import dynamic from "next/dynamic";
import {useSession } from "next-auth/react"; 
import OrderList from "../../app/(User Dashboard)/profile/component/orderdatafetched";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });



export default function ProfilePage() {
  const { user, loading, fetchUser } = useUser();
  const router = useRouter();
  const {status} = useSession();
   const [hasOrders, setHasOrders] = useState<boolean>(true); // default true


  useEffect(() => {
    fetchUser(); // explicitly fetch on page load
  }, [fetchUser]);

  useEffect(() => {
    if (loading) return; // Wait for loading to complete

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
    return;
  }

  return (
    <>
   

   <div className={`${style.userprofilewrapper} ${hasOrders ? style.hasOrderProfilewrapper : ''}`}>
      <div className={style.topHeader}>
        <Link href={status === "authenticated" ? "/profile" : "/login"}>
          <Image
            src="./icons/userIcon.svg"
            alt="user Icon"
            width={32}
            height={32}
            priority
          />
        </Link>
        <Image
          src="./icons/horizontalLogo.svg"
          alt="Admit Quest"
          width={118}
          height={21}
          priority
        />
      </div>
   
        <div className={style.profileheading}>
          <p className={style.profilename}>Hi, {user.name || "student" }</p>
          <h2>{ hasOrders ? "Your Applications" : "Let’s Get You Admitted!"}</h2>

        </div>

      
        <div className={hasOrders ? style.hasorderWrapper : style.centerWrapper}>

            {!hasOrders ? (
              <>
                <div className={style.logowrapper}>
                  <Link href="/start-application" className={style.logolink}>
                    <div style={{ width: '400px', height: '150px' }}>
                      <DynamicLottie animationData={animationadd} loop={true} />
                    </div>
                  </Link>
                </div>

                <div className={style.newapplication_wrap}>
                  <Link href="/start-application" className={style.newapplication}>
                    Start New Application
                  </Link>
                </div>
              </>
            ) : (
              <div className={style.hasorder}>
                <div className={style.newapplication_has_wrap}>
                  <Link href="/start-application" className={style.newapplication}>
                    Start New Application
                  </Link>
                </div>
              </div>
            )}
            <div className={`${style.applicationprocesswrapper} ${style.applicationprocessuserwrapper}`}>
              <OrderList setHasOrders={setHasOrders} allApplications={false} />
            </div>
          </div>

      </div>

    </>
  );
}
