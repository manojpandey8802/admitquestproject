"use client";
import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext"; // Ensure UserContext is properly implemented
import Image from "next/image";
import style from "../profile/component/profile.module.scss"; // Adjust path if necessary
import BackButton from "@/components/BackButton/BackButton"; // Ensure BackButton component exists
import EditProfileForm from "../../../components/AuthForm/EditProfileForm"; // Ensure correct path to form

export default function EditProfilePage() {
  const { user, loading } = useUser(); // Get user data from context
  const router = useRouter();
  const [showEditModal, setShowEditModal] = useState(false); // State to toggle modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Open modal to edit personal information
  const handleEditPersonalInfo = useCallback(() => {
    setShowEditModal(true);
    setIsModalOpen(true)
  }, []);

  // Close modal
  const handleCloseModal = useCallback(() => {
    setShowEditModal(false);
  }, []);

  // Redirect to login if the user is not logged in
  useEffect(() => {
    if (loading) return;
    if (!user || !user.mobile) {
      router.push("/login"); // Redirect if no user or mobile info
    }
  }, [user, loading, router]);

  // Loading state or no user
  if (loading) return <p>Loading profile...</p>;
  if (!user) return <p>No profile data available. Redirecting...</p>;


  

  return (
    <>
      <div className={style.profileedit_wrap}>
        <div className={style.EdittopHeader}>
          <BackButton />
          <Image
            src="/icons/horizontalLogo.svg"
            alt="Admit Quest"
            width={118}
            height={21}
            priority
          />
        </div>
      </div>

      <div className={style.profilewrapper_edit}>
        <div className={style.useEditIcon}>
          <div className={style.imageWrap}>
            <Image
              src="/images/usericon.svg"
              alt="User Icon"
              width={110}
              height={110}
              priority
            />
            <div className={style.imageuploadicon}>
              <Image
                src="/icons/edit.png"
                alt="Edit Icon"
                width={44}
                height={44}
                priority
              />
            </div>
          </div>
        </div>

        <div className={style.profileText}>
          <h3>{user?.name ?? "Name not available"}</h3>
          <p>{user?.email ?? "Email not available"} | {user?.mobile ?? "Mobile not available"}</p>
        </div>
      </div>

      <div className={style.applicationprocesswrapper}>
        <div className={style.applicationprocesswrapper_heading}>
          <h4>Applications</h4>
          <span className={style.Progress}>In Progress</span>
        </div>

        <div className={style.applicationprocesswrapper_mid}>
          <p>No applications received yet.</p>
          <p
            onClick={handleEditPersonalInfo}
            style={{ cursor: "pointer", color: "#0070f3" }}
          >
            Edit Personal Information
          </p>
        </div>
      </div>

      {showEditModal && (
     
            <EditProfileForm
              profileData={{
                fullName: user?.name ?? "",
                email: user?.email ?? "",
                selectedCourse: { id: user?.course_id ?? 0 },
                selectedCourseName: user?.course_name ?? "",
              }}
              setProfileData={(data) => console.log(data)} // Handle form data
              setIsSubmitting={(isSubmitting) => console.log(isSubmitting)} // Handle submitting state
              error={""} // Handle error state
              setError={(error) => console.log(error)} // Handle error
              loading={false} // Handle loading state of form
              onClose={handleCloseModal} // Close modal on submit/cancel
              isOpen={isModalOpen}
            />

      )}
    </>
  );
}
