'use client';

import { useState, useEffect } from "react";
import style from "../AuthForm/signinUp.module.scss";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useCourse } from "@/context/CourseContext";
import { useUser } from "@/context/UserContext";
import { getAllCourses } from "@/api/services/courses";
import { Errorcross } from "@/constants/images";
import Image from "next/image";
import { ProfileData, EditProfileFormProps, CourseData } from "../../ types/type";
import BackButton from "@/components/BackButton/BackButton"; // Ensure BackButton component exists
import {completeProfile } from "@/api/services/auth";
import { getSession } from "next-auth/react";


export default function EditProfileForm({

  
  profileData,
  setProfileData,
  setIsSubmitting,
  error,
  setError,
  loading,
  onClose,
}: EditProfileFormProps) {
  const { setSelectedCourse } = useCourse();
  const { user, setUser } = useUser();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [fullName, setFullName] = useState(profileData.fullName || user?.name || "");
  const [email, setEmail] = useState(profileData.email || user?.email || "");
  const [modalSelectedCourse, setModalSelectedCourse] = useState<CourseData | null>(
    profileData.selectedCourse ? { id: profileData.selectedCourse.id, name: "" } : null
  );
  const [errors, setErrors] = useState<{ fullName?: string; email?: string; course?: string }>({});

  interface ExtendedSession {
    accessToken?: string;
    expires: string;
  }

  console.log("edit component call");
  console.log("profileData", profileData);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getAllCourses();
        if (Array.isArray(response.data)) {
          setAllCourses(response.data);
          if (profileData.selectedCourse && !modalSelectedCourse?.name) {
            const match = response.data.find((c: Course) => c.id === profileData.selectedCourse.id);
            if (match) {
              setModalSelectedCourse(match);
            }
          }
        } else {
          throw new Error("Failed to load courses.");
        }
      } catch (err) {
        console.error("Error fetching courses:", err);
      }
    };
    fetchCourses();
  }, []);

  const validateField = (field: keyof typeof errors, value: string) => {
    let error = "";

    if (field === "fullName" && /\d/.test(value)) {
      error = "Full name must not contain numbers.";
    }

    if (field === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        error = "Email format is invalid";
      } else if (value.length > 255) {
        error = "Email should not exceed 255 characters";
      }
    }

    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (/\d/.test(fullName)) newErrors.fullName = "Full name must not contain numbers.";

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      newErrors.email = "Email format is invalid";
    } else if (email.length > 255) {
      newErrors.email = "Email should not exceed 255 characters";
    }

    if (!modalSelectedCourse || modalSelectedCourse.name === "Select course") {
      newErrors.course = "Please select a valid course.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleSubmit = async (event: React.FormEvent) => {
  //   event.preventDefault(); // Prevent default form submission
  //   setIsSubmitting(true);
  
  //   // Validate the form before submitting
  //   if (!validateForm()) {
  //     setIsSubmitting(false);
  //     return;
  //   }
  
  //   const { fullName, email, selectedCourse } = profileData;
  //   console.log("manojdjdj", profileData)
  
  //   // Check if the selected course is valid
  //   if (!selectedCourse || !selectedCourse.id) {
  //     setError("Please select a course.");
  //     setIsSubmitting(false);
  //     return;
  //   }
  
  //   try {
  //     // Assuming you have a token stored or fetched from session
  //     const session = await getSession();
  //     const token = (session as ExtendedSession)?.accessToken || null;
  
  //     if (!token) {
  //       setError("Please sign in to continue.");
  //       setIsSubmitting(false);
  //       return;
  //     }
  
  //     // Now you can call your completeProfile function
  //     const response = await completeProfile(fullName, email, selectedCourse.id, token);
  
  //     if (response.success) {
  //       console.log('Profile updated successfully:', response);
  //       // Handle further actions after profile is successfully updated
  //     } else {
  //       setError(response.message || "Profile update failed.");
  //     }
  //   } catch (err) {
  //     console.log(err);
  //     setError("An unexpected error occurred.");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault(); // Prevent default form submission
    setIsSubmitting(true);
  
    // Validate the form before submitting
    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }
  
    // Log the values to ensure that they are updated correctly
    console.log("Submitting profile update with the following data:");
    console.log("Full Name:", fullName);
    console.log("Email:", email);
    console.log("Selected Course ID:", modalSelectedCourse?.id);
  
    // Check if the selected course is valid
    if (!modalSelectedCourse || !modalSelectedCourse.id) {
      setError("Please select a course.");
      setIsSubmitting(false);
      return;
    }
  
    try {
      // Assuming you have a token stored or fetched from session
      const session = await getSession();
      const token = (session as ExtendedSession)?.accessToken || null;
  
      if (!token) {
        setError("Please sign in to continue.");
        setIsSubmitting(false);
        return;
      }
  
      // Now you can call your completeProfile function
      const response = await completeProfile(fullName, email, modalSelectedCourse.id, token);
  
      if (response.success) {
        console.log('Profile updated successfully:', response);
        // Optionally update the user state or perform other actions
      } else {
        setError(response.message || "Profile update failed.");
      }
    } catch (err) {
      console.log(err);
      setError("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };
  
  

  return (
    <>

       <div className={style.modalOverlay}>
              <div className={`${style.editModalContent}`}>
                <div className={style.EdittopHeader}>
                  <BackButton />
                  
                   <h3>Edit Profile Information</h3>
                </div>
                <p className={style.updatepara}>Update your details to keep your profile accurate and up to date.</p>
                <form className={style.EditFormwrapper}>
                <div className={style.inputmidWrapper}>
                  <label className={style.label}>Your full name*</label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      validateField("fullName", e.target.value);
                    }}
                    className={`${style.inputField} ${errors.fullName ? style.errorBorder : ""}`}
                  />
                  {errors.fullName && (
                    <span className={style.errorprofileIcon}>
                      <Image src={Errorcross} alt="ErrorIcon" priority />
                    </span>
                  )}
                  {errors.fullName && <p className={style.errorMessage}>{errors.fullName}</p>}
                </div>

                <div className={style.inputmidWrapper}>
                  <label className={style.label}>Your email address*</label>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      validateField("email", e.target.value);
                    }}
                    className={`${style.inputField} ${errors.email ? style.errorBorder : ""}`}
                  />
                  {errors.email && (
                    <span className={style.errorprofileIcon}>
                      <Image src={Errorcross} alt="ErrorIcon" priority />
                    </span>
                  )}
                  {errors.email && <p className={style.errorMessage}>{errors.email}</p>}
                </div>

                <div className={style.inputmidWrapper}>
                  <label className={style.label}>Your mobile number</label>
                  <input
                    type="text"
                    placeholder="Mobile Number"
                    value={user?.mobile || ""}
                    readOnly
                    className={`${style.inputField} ${style.readOnlyField}`}
                  />
                </div>

                <div className={style.inputmidWrapper}>
                  <label className={style.label}>Which course are you interested in?*</label>
                  <ul
                    className={`${style.selectcourse} ${errors.course ? style.errorBorder : ""}`}
                    onClick={() => {
                      setIsModalOpen(true);
                      validateField("course", "");
                    }}
                  >
                    <li>{modalSelectedCourse ? modalSelectedCourse.name : "Select course"}</li>
                  </ul>
                  {errors.course && (
                    <span className={style.errorprofileIcon}>
                      <Image src={Errorcross} alt="ErrorIcon" priority />
                    </span>
                  )}
                  {errors.course && <p className={style.errorMessage}>{errors.course}</p>}

                  <SelectCoursePopup
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onCourseSelect={(course: Course) => {
                      setModalSelectedCourse(course);
                      setSelectedCourse(course);
                      validateField("course", "");
                    }}
                    selectedCourse={modalSelectedCourse}
                    courses={allCourses}
                  />
                </div>
                <button
                  type="submit"
                  className={style.EditsubmitButton}
                  onClick={handleSubmit}
                  disabled={
                    loading ||
                    !fullName.trim() ||
                    !email.trim() ||
                    !modalSelectedCourse ||
                    !modalSelectedCourse.name.trim()
                  }
                >
                  Done
                </button>

                </form>
              </div>

          
      </div>
    </>
  );
}
