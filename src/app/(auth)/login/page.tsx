"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import SignupOtpModal from "../../../components/AuthForm/SignupOtpModal";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const isLoginPage = searchParams.get("login") === "true"; // ✅ Check if ?login=true exists

  const [isModalOpen, setIsModalOpen] = useState(true);

  useEffect(() => {
    if (isLoginPage) {
      setIsModalOpen(true); // 
    }
  }, [isLoginPage]);

  return (
    <div>
      {isModalOpen && <SignupOtpModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}  />}
    </div>
  );
}
