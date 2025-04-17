"use client";
import React, { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext"; // Ensure UserContext is properly implemented
import Image from "next/image";
import style from "../profile/component/profile.module.scss"; // Adjust path if necessary
import BackButton from "@/components/BackButton/BackButton"; // Ensure BackButton component exists
import EditProfileForm from "../../../components/AuthForm/EditProfileForm"; // Ensure correct path to form
import { useSession } from "next-auth/react";
import {uploadProfilePicture } from "@/api/services/auth";

export default function EditProfilePage() {
  const { user, loading } = useUser(); // Get user data from context
  const { data: session, status} = useSession();
  const token = session?.accessToken;
  const router = useRouter();
  const [showEditModal, setShowEditModal] = useState(false); // State to toggle modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileImage, setProfileImage] = useState("/images/usericon.svg");
  const [loadings, setLoadings] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState("");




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

  // Trigger hidden file input when user clicks icon
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
   

    if (!file || !token) return;

    try {
      setLoadings(true);
      const response = await uploadProfilePicture(file, token);

      if (response.success) {
        console.log("Upload successful:", response.imageUrl);
        setProfileImage(response.imageUrl || "/images/usericon.svg");
      } else {
        setErrorMessage(response.message || "Upload failed");
      }
    } catch (err) {
      console.error("Error uploading file:", err);
      setErrorMessage("Error uploading file");
    } finally {
      setLoadings(false);
    }
  };

  const handleIconClick = () => {
    fileInputRef.current?.click(); // Simulate file input click
  };
  
  

  // Loading state or no user
  if (loading) return <p>Loading profile...</p>;
  if (!user) return <p>No profile data available. Redirecting...</p>;


  

  return (
    <>
      <div className={style.profileedit_wrap}>
        <div className={style.profileeditOverlay}>
            <Image
                src="/images/profileedit.png"
                alt="Admit Quest"
                width={375}
                height={246}
                priority
              />


        </div>
        </div>


        <div className={style.Editformwrapper}>
      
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
                  src={profileImage}
                  alt="User Icon"
                  width={110}
                  height={110}
                  priority
                />
                <div className={style.imageuploadicon} onClick={handleIconClick}>
                  <Image
                    src="/icons/edit.png"
                    alt="Edit Icon"
                    width={44}
                    height={44}
                    priority
                  />
                </div>
                <form>
                <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        accept="image/*"
        onChange={handleFileChange}
      />
                </form>
            </div>
        </div>

        <div className={style.profileText}>
          <h3>{user?.name ?? "Name not available"}</h3>
          <p>{user?.email ?? "Email not available"} | {user?.mobile ?? "Mobile not available"}</p>
        </div>
     

      <div className={style.applicationprocesswrapper}>
        <div className={style.applicationprocesswrapper_heading}>
          <h4>Applications</h4>
          <span className={style.Progress}>In Progress</span>
        </div>

        <div className={style.applicationprocesswrapper_mid}>
          <p>No applications received yet.</p>
       
        </div>
      </div>
     


      <div className={style.ProfilecontrolWrapper}>
          <h3>Profile Control</h3>

        <div className={style.profileeditmid}>
          <div className={style.profileditmidleft} onClick={handleEditPersonalInfo}
            style={{ cursor: "pointer"}}>
            <Image
              src="/icons/User-Profile.svg"
              alt="Edit Profile"
              width={20}
              height={20}
              priority
            />
            <p>Edit Personal Information</p>
          </div>
          <div className={style.profileditmidright}>
            <Image
              src="/icons/arrowright.svg"
              alt="Edit Profile"
              width={20}
              height={20}
              priority
            />
          </div>
       </div>
       <div className={style.profileeditmid}>
          <div className={style.profileditmidleft}>
            <Image
              src="/icons/unlock.svg"
              alt="Edit Profile"
              width={20}
              height={20}
              priority
            />
            <p>Privacy Policy</p>
          </div>
          <div className={style.profileditmidright}>
            <Image
              src="/icons/arrowright.svg"
              alt="Edit Profile"
              width={20}
              height={20}
              priority
            />
          </div>
       </div>
       <div className={style.profileeditmid}>
          <div className={style.profileditmidleft}>
            <Image
              src="/icons/phone.svg"
              alt="Edit Profile"
              width={20}
              height={20}
              priority
            />
            <p>Contact Us</p>
          </div>
          <div className={style.profileditmidright}>
            <Image
              src="/icons/arrowright.svg"
              alt="Edit Profile"
              width={20}
              height={20}
              priority
            />
          </div>
       </div>

       <div className={style.profileeditmid}>
          <div className={style.profileditmidleft}>
            <Image
              src="/icons/logout.svg"
              alt="Edit Profile"
              width={20}
              height={20}
              priority
            />
            <p>Logout</p>
          </div>
          <div className={style.profileditmidright}>
            <Image
              src="/icons/arrowright.svg"
              alt="Edit Profile"
              width={20}
              height={20}
              priority
            />
          </div>
       </div>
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
