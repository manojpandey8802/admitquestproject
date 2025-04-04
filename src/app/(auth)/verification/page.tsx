"use client";

import { useState, useEffect } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import SignupOtpModal from "../../../components/AuthForm/SignupOtpModal";

export default function LoginPage() {
  const pathname = usePathname(); 
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [mobile, setMobile] = useState(""); // Ensure mobile state exists

  useEffect(() => {
    const storedMobile = localStorage.getItem("user_mobile");
    if (storedMobile) {
      setMobile(storedMobile); // Retrieve stored mobile number
    }
  }, []);

  return (
    <div>
      {isModalOpen && <SignupOtpModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          mobile={mobile} // Pass the mobile prop
        />}
    </div>
  );
}
