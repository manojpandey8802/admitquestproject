"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import SignupOtpModal from "../../../components/AuthForm/SignupOtpModal";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const isLoginPage = searchParams.get("login") === "true";
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const [mobile, setMobile] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isLoginPage) {
      setIsModalOpen(true);
    }
  }, [isLoginPage]);

  const handleClose = () => {
    setIsModalOpen(false);
    router.push(callbackUrl); // ✅ Redirect to callbackUrl after closing modal
  };

  return (
    <div>
      {isModalOpen && (
        <SignupOtpModal
          mobile={mobile}
          isOpen={isModalOpen}
          onClose={handleClose}
        />
      )}
    </div>
  );
}
