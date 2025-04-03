"use client";

import { useState, useEffect } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import SignupOtpModal from "../../../components/AuthForm/SignupOtpModal";

export default function LoginPage() {
  const pathname = usePathname(); 
  const [isModalOpen, setIsModalOpen] = useState(true);

  return (
    <div>
      {isModalOpen && <SignupOtpModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
