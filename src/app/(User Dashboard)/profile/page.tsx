"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { useSession } from "next-auth/react";
import Image from "next/image";
import style  from "../profile/component/profile.module.scss";
import BackButton from "@/components/BackButton/BackButton";
import EditProfileForm from "../../../components/AuthForm/EditProfileForm";
import { uploadProfilePicture } from "@/api/services/auth";
import ContactUs from "../../../components/Contact/ContactUs";
import LogoutButton from "../../../components/LogoutButton";
import Link from "next/link";
import CONFIG from "@/config";
import OrderList from "../profile/component/orderdatafetched";
import ClientRouteTracker from "../../../app/ClientRouteTracker";
import howadmitQuest from "../../../../public/icons/howadmitQuest.svg";
import  HowthisWork  from "@/components/howThisWork/HowthisWork";
import hamburgerIcon from "../../../../public/icons/hamburger.svg";
import AIChatButton from "@/components/AIChatButton/aichat";






export default function ProfilePage() {

  const { user, fetchUser } = useUser();

  const { data: session } = useSession();
  const router = useRouter();
  const token = session?.accessToken;

  const [showEditModal, setShowEditModal] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);  
  const getImageUrl = (img?: string): string =>
    img ? `${CONFIG.imageBaseUrl}/profile-pictures/${img}` : "/images/usericon.svg";
  const [profileImage, setProfileImage] = useState<string>(getImageUrl(user?.image || ''));
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isContactModalOpen, setContactModalOpen] = useState(false);
  const [howItWorkModalOpen, setHowItWorkModalOpen] = useState(false);

  const [loading] = useState(false);
  const [isImageUploading, setIsImageUploading] = useState(false);

  const [, setHasOrders] = useState<boolean>(true); // default true


  const handleCloseModal = useCallback(() => {
    setShowEditModal(false);
    setIsModalOpen(false);
  }, []);

  const handleHowItWorkOpenModal = () => {
    setHowItWorkModalOpen(true);
  };

  const handleHowItWorkCloseModal = () => {
    setHowItWorkModalOpen(false);
  };

  useEffect(() => {
    fetchUser(); // This triggers your API call on page load
  }, [fetchUser]);
  



  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      console.log("Please select a file to upload.");
      return;
    }

    setIsImageUploading(true); 
  
    if (!token) {
      console.log("Authentication error. Please try logging in again.");
      return;
    }
  
    // Validate file type before upload
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      console.log("Please upload an image file (JPEG, PNG, WebP, or SVG).");
      setIsImageUploading(false); 
      return;
    }
  
    // Validate file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      console.log("File size too large. Maximum allowed size is 5MB.");
      setIsImageUploading(false); 
      return;
    }
  
    try {
      setIsImageUploading(true); 
  
      const response = await uploadProfilePicture(file, token);
  
      if (response.success) {
        setProfileImage(response.imageUrl || "/images/usericon.svg");
        console.log('Uploaded Image URL:', response.imageUrl);
      } else {
        console.log(response.message || "Upload failed. Please try again.");
        setProfileImage("/images/usericon.svg");
      }
    } catch (err) {
      console.error("Error uploading file:", err);
      
    } finally {
      setIsImageUploading(false); 
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };
  
  // Trigger file input
  const handleIconClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleBackClick = () => {
    const cameFromEditProfile = localStorage.getItem('fromEditProfile');
  
    if (cameFromEditProfile === 'true') {
      localStorage.removeItem('fromEditProfile'); 
      router.push('/'); 
    } else {
      router.back(); // Default behavior (go to previous page)
    }
  };

  if (loading) return;

  
  
 

  return (
    <>
     <ClientRouteTracker />

 
    {/* ...all your JSX content... */}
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
        <BackButton onClick={handleBackClick} />
          <Image
            src="/icons/horizontalLogo.svg"
            alt="Admit Quest"
            width={118}
            height={21}
            priority
          />
          <AIChatButton />
        </div>
      </div>

      <div className={style.profilewrapper_edit}>
        <div className={style.useEditIcon}>
          <div className={style.imageWrap}>
            {isImageUploading && (
              <div className={style.loaderOverlay}>
                <div className={style.spinner}></div>
              </div>
            )}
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
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              accept="image/*"
              onChange={handleFileChange}
            
            />
          </div>
        </div>

        <div className={style.profileText}>
          <h3>{user?.name ?? "Student"}</h3>
          <p>
            {user?.email ?? ""} |{" "}
            {user?.mobile ?? ""}
          </p>
        </div>

        <div className={style.applicationprocesswrapper}>
          <div className={style.applicationprocesswrapper_heading}>
            <h4>Applications</h4>
          </div>
          <OrderList setHasOrders={setHasOrders} allApplications={false} />

          <Link href="/profile/applications" className={style.applicationprocesswrapper_viewall}>View All Applications
          <Image src="/icons/arrowright.svg" alt="Arrow" width={20} height={20} priority />
          </Link>
        </div>

        <div className={style.ProfilecontrolWrapper}>
          <h3>Profile Control</h3>

            <Link href="/editprofile" className={style.profileeditmid} style={{ cursor: "pointer" }}>
              <div className={style.profileditmidleft}>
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
                  alt="Arrow"
                  width={20}
                  height={20}
                  priority
                />
              </div>
            </Link>

          <div className={style.profileeditmid}>
          <Link href="/privacy">
            <div className={style.profileditmidleft}>
              <Image
                src="/icons/privacypolicy.svg"
                alt="Privacy Policy"
                width={20}
                height={20}
                priority
              />
              <p>Privacy Policy</p>
            </div>
            </Link>
            <div className={style.profileditmidright}>
              <Image
                src="/icons/arrowright.svg"
                alt="Arrow"
                width={20}
                height={20}
                priority
              />
            </div>
          </div>

          <div className={style.profileeditmid}>
            <div className={style.profileditmidleft}  onClick={handleHowItWorkOpenModal}>
              <Image
                src={howadmitQuest}
                alt="Contact Us"
                width={20}
                height={20}
                priority
              />
              <p>How AdmitQuest Works?</p>
            </div>
            <div className={style.profileditmidright}>
              <Image
                src="/icons/arrowright.svg"
                alt="Arrow"
                width={20}
                height={20}
                priority
              />
            </div>
          </div>
          
          <div className={style.profileeditmid}>
          <Link href="/frequentlyaskedquestions">
            <div className={style.profileditmidleft}>
              <Image
                src={hamburgerIcon}
                alt="Privacy Policy"
                width={20}
                height={20}
                priority
              />
              <p>Frequently Asked Questions</p>
            </div>
            </Link>
            <div className={style.profileditmidright}>
              <Image
                src="/icons/arrowright.svg"
                alt="Arrow"
                width={20}
                height={20}
                priority
              />
            </div>
          </div>

          <div className={style.profileeditmid}>
            <div className={style.profileditmidleft}  onClick={() => setContactModalOpen(true)}>
              <Image
                src="/icons/phone.svg"
                alt="Contact Us"
                width={20}
                height={20}
                priority
              />
              <p>Contact Us</p>
            </div>
            <div className={style.profileditmidright}>
              <Image
                src="/icons/arrowright.svg"
                alt="Arrow"
                width={20}
                height={20}
                priority
              />
            </div>
          </div>

          <div className={style.profileeditmid}>
            <div className={style.profileditmidleft}>
              <LogoutButton />
            </div>
            <div className={style.profileditmidright}>
              <Image
                src="/icons/arrowright.svg"
                alt="Arrow"
                width={20}
                height={20}
                priority
              />
            </div>
          </div>
        </div>
        <HowthisWork
        isOpen={howItWorkModalOpen}
        onClose={handleHowItWorkCloseModal}
        />
      </div>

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
          setError={(error) => console.error("Form error:", error)}
          loading={false}
          onClose={handleCloseModal}
          isOpen={isModalOpen}
        />
      )}

      <ContactUs
        isOpen={isContactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      

    </>
  );
}