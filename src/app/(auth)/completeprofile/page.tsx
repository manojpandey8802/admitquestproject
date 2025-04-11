"use client";

import React, { useEffect, useState } from "react";
import SignupOtpModal from "../../../components/AuthForm/SignupOtpModal";
import { usePathname } from "next/navigation";
import { useUser } from "@/context/UserContext";

export default function CompleteProfile() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const storedMobile = localStorage.getItem("user_mobile") || "";
    setMobile(storedMobile);
  }, []);

  useEffect(() => {
    // Show modal if user is on /completeprofile route
    if (pathname === "/completeprofile") {
      setStep(3);
      setIsModalOpen(true);
    }
  }, [pathname]);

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
