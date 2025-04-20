"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import EditProfileForm from "../../../components/AuthForm/EditProfileForm";

export default function EditProfilePage() {
  const { user } = useUser();

  const router = useRouter();
  const [showEditModal, setShowEditModal] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!user || !user.mobile) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleCloseModal = useCallback(() => {
    setShowEditModal(false);
    setIsModalOpen(false);
  }, []);

  if (loading) return null;

  return (
    <>
      {showEditModal && (
        <EditProfileForm
          profileData={{
            fullName: user?.name ?? "",
            email: user?.email ?? "",
            selectedCourse: { id: user?.course_id ?? 0 },
            selectedCourseName: user?.course_name ?? "",
          }}
          setProfileData={(data) => console.log("Updated Profile", data)}
          setIsSubmitting={(isSubmitting) => console.log("Submitting:", isSubmitting)}
          error={""}
          setError={(error) => console.error("Form error:", error)}
          loading={false}
          onClose={handleCloseModal}
          isOpen={isModalOpen}
        />
      )}
    </>
  );
}
