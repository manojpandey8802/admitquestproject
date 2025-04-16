"use client";

import React, { useEffect, useState } from "react";
import SignupOtpModal from "../../../components/AuthForm/SignupOtpModal";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext"; // Import UserContext to check user data

export default function CompleteProfile() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const { user, loading } = useUser(); // Access user context
  const [mobile, setMobile] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const storedMobile = localStorage.getItem("user_mobile") || "";
    setMobile(storedMobile);
  }, []);

  useEffect(() => {
    if (!loading) {
      const isIncomplete =
        !user?.name || !user?.email || !user?.course_id;

      if (pathname === "/completeprofile") {
        if (isIncomplete) {
          setStep(3);
          setIsModalOpen(true);
        } else {
          // If user already has name, email, and course, redirect to /profile or home
          router.push("/profile"); // or "/" based on your flow
        }
      }
    }
  }, [pathname, user, loading, router]); // Added 'router' to the dependency array

  return (
    <SignupOtpModal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      step={step}
      Step={setStep}
      mobile={mobile}
    />
  );
}
