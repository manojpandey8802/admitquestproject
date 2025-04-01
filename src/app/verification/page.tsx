"use client";

import { useState, useEffect } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import SignupOtpModal from "../../components/AuthForm/SignupOtpModal";

export default function LoginPage() {
  const pathname = usePathname(); // ✅ Get the current pathname
  const [isModalOpen, setIsModalOpen] = useState(true);
  console.log("Current Pathname:", pathname); // ✅ Log pathname

  return (
    <div>
      {isModalOpen && <SignupOtpModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
