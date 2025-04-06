"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthWrapper from "../../../components/AuthForm/sessionwrapper";
import SignupOtpModal from "../../../components/AuthForm/SignupOtpModal";


export default function CompleteProfile() {
  const searchParams = useSearchParams();
  const isCompleteProfile = searchParams.get("completeprofile") === "true";
  const [mobile, setMobile] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(true);
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  
    if (isCompleteProfile) {
      setIsModalOpen(true);
    }
  }, [status, isCompleteProfile]); // <-- ✅ add `status` here
  

  return (
    <div>
      {isModalOpen && <SignupOtpModal isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          mobile={mobile}/>}
    </div>
  );
}
