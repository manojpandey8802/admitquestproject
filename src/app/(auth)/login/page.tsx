"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "next-auth/react";
import SignupOtpModal from "../../../components/AuthForm/SignupOtpModal";

export default function LoginPage() {
  const [loading, setLoading] = useState(true);
  const [mobile, setMobile] = useState(""); 
  const [isModalOpen, setIsModalOpen] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      const session = await getSession();
      if (session) {
        router.replace("/completeprofile"); // Avoid showing login UI
      } else {
        setLoading(false); // Allow rendering login UI
      }
    };

    checkSession();
  }, [router]);

  const handleClose = () => {
    setIsModalOpen(false);
  };

  if (loading) return null; // ⛔ prevent flicker by not rendering anything

  return (
    <>
      {isModalOpen && (
        <SignupOtpModal
          mobile={mobile}
          isOpen={isModalOpen}
          onClose={handleClose}
        />
      )}
    </>
  );
}
