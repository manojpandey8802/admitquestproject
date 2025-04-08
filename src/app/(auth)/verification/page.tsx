"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "next-auth/react";
import SignupOtpModal from "../../../components/AuthForm/SignupOtpModal";

export default function VerificationPage() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    const checkSessionAndMobile = async () => {
      const session = await getSession();
      if (session) {
        router.replace("/completeprofile");
        return;
      }
      const storedMobile = localStorage.getItem("user_mobile");
      if (!storedMobile) {
        router.replace("/login");
        return;
      }
      setMobile(storedMobile);
      setIsModalOpen(true);
    };

    checkSessionAndMobile();
  }, [router]);

  return (
    <div>
      {isModalOpen && (
        <SignupOtpModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          mobile={mobile}
        />
      )}
    </div>
  );
}
