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
import ClientRouteTracker from "../../../app/ClientRouteTracker";
import CONFIG from "@/config";
import { orderDataFetched } from "@/api/services/auth";


export default function ProfilePage() {

  console.log("profilepagecalll")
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


  const [loading, setLoadings] = useState(false);

  const handleCloseModal = useCallback(() => {
    setShowEditModal(false);
    setIsModalOpen(false);
  }, []);


  useEffect(() => {
    fetchUser(); // This triggers your API call on page load
  }, [fetchUser]);

  // useEffect(() => {
  //   if (loading) return;
  //   if (status === "authenticated") {
  //     router.push("/login");
  //   }
  // }, [user, loading, router, status]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      console.log("Please select a file to upload.");
      return;
    }
  
    if (!token) {
      console.log("Authentication error. Please try logging in again.");
      return;
    }
  
    // Validate file type before upload
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      console.log("Please upload an image file (JPEG, PNG, WebP, or SVG).");
      return;
    }
  
    // Validate file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      console.log("File size too large. Maximum allowed size is 5MB.");
      return;
    }
  
    try {
      setLoadings(true);
  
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
      setLoadings(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };
  
  // Trigger file input
  const handleIconClick = () => {
    fileInputRef.current?.click();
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
          <BackButton onClick={() => router.push('/')}  />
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
            <span className={style.Progress}>In Progress</span>
          </div>
         

          <div className={style.applicationprocesswrapper_mid_all}>
            <h4>Application ID: C2502492</h4>
              <div className={style.applicationprocesswrapper_mid_card_wrap}>
                <div className={style.applicationprocesswrapper_mid_card}>
                  <div className={style.applicationprocesswrapper_mid_card_logo}>
                    <Image
                      src="/icons/collegelogo.svg"
                      alt="College Logo"
                      width={50}
                      height={50}
                      priority
                    />
                  </div>
                  <div className={style.applicationprocesswrapper_mid_card_text}>
                    <h4>University of Toronto</h4>
                    <p className={style.locationwrap}>
                      <span className={style.locationIcon}>
                      <Image
                        src="/icons/location-dot-regular1.svg"
                        alt="College Logo"
                        width={12}
                        height={12}
                        priority
                      />
                      </span>Jalandhar 
                    </p>
                  </div>
                
                </div>
                <p>BTech - Computer Science</p>
              </div>

              <div className={style.applicationprocesswrapper_mid_card_wrap}>
                <div className={style.applicationprocesswrapper_mid_card}>
                  <div className={style.applicationprocesswrapper_mid_card_logo}>
                    <Image
                      src="/icons/collegelogo.svg"
                      alt="College Logo"
                      width={50}
                      height={50}
                      priority
                    />
                  </div>
                  <div className={style.applicationprocesswrapper_mid_card_text}>
                    <h4>University of Toronto</h4>
                    <p className={style.locationwrap}>
                      <span className={style.locationIcon}>
                      <Image
                        src="/icons/location-dot-regular1.svg"
                        alt="College Logo"
                        width={12}
                        height={12}
                        priority
                      />
                      </span>Jalandhar 
                    </p>
                  </div>
                
                </div>
                <p>BTech - Computer Science</p>
              </div>
          {/* <p>No applications received  yet.</p> */}
          </div>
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
          error={""}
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
