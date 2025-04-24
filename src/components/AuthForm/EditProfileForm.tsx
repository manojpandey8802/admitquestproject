'use client';

import { useState, useEffect, useRef} from "react";
import style from "../AuthForm/signinUp.module.scss";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useCourse } from "@/context/CourseContext";
import { useUser } from "@/context/UserContext";
import { Errorcross, SuccessIcon } from "@/constants/images";
import Image from "next/image";
import {EditProfileFormProps } from "../../ types/type";
import BackButton from "@/components/BackButton/BackButton";
import { completeProfile } from "@/api/services/auth";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";


export default function EditProfileForm({
  onInputChange,
  profileData,
  setIsSubmitting,
  setError,
  loading,
  onClose,
  preview = false, 
}: EditProfileFormProps & { preview?: boolean }){
  const { user } = useUser();
  const router = useRouter();
  const { selectedCourse, setSelectedCourse, courses } = useCourse();
  const initialCourseIdRef = useRef<number | null>(selectedCourse?.id ?? null);
  const { data: session } = useSession();
  const token = session?.accessToken;
  const [isModalOpen, setIsModalOpen] = useState(false);
 
  const [isSuccess, setIsSuccess] = useState(false);
  // Extract initial values once
  const initialFullName = profileData.fullName || user?.name || "";
  const initialEmail = profileData.email || user?.email || "";
  // State for form fields
  const [fullName, setFullName] = useState(initialFullName);
  const [email, setEmail] = useState(initialEmail);
  const [courseId, setCourseId] = useState<number>(selectedCourse?.id ?? 0);


  useEffect(() => {
    console.log("Selected course ID:", selectedCourse?.id);
    console.log("Initial course ID:", initialCourseIdRef.current);
    console.log("Course changed:", selectedCourse?.id !== initialCourseIdRef.current);
    if (selectedCourse?.id && initialCourseIdRef.current === null) {
      initialCourseIdRef.current = selectedCourse.id;
    }
  }, [selectedCourse]);
  
  type FieldKey = "fullName" | "email" | "course";

  const handleInputChange = (field: FieldKey, value: string) => {
    if (field === "fullName") {
      setFullName(value);
    } else if (field === "email") {
      setEmail(value);
    } else if (field === "course") {
      setCourseId(Number(value)); // ⬅️ convert to number here
    }
  
    if (onInputChange) {
      onInputChange(field, value);
    }
    validateField(field, value);
  };
  
  const isFormChanged = () => {
    const nameChanged = fullName.trim() !== initialFullName.trim();
    const emailChanged = email.trim() !== initialEmail.trim();
    const courseChanged = selectedCourse?.id !== initialCourseIdRef.current;
  
    const isNotEmpty = fullName.trim() !== "" && email.trim() !== "";
  
    return isNotEmpty && (nameChanged || emailChanged || courseChanged);
  };
  


    useEffect(() => {
      // Set the flag when coming from Edit Profile
      localStorage.setItem('fromEditProfile', 'true');
    }, []);

  
  
    const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    course?: string;
  }>({});
  
  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => {
        setIsSuccess(false);
      }, 2000); // 5000ms = 5s
  
      return () => clearTimeout(timer); // cleanup if component unmounts
    }
  }, [isSuccess]);
  



  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleCourseSelect = (course: Course) => {
    console.log("Selected Course:", course); // Log selected course for debugging
    setSelectedCourse(course); // Ensure this is updating correctly
    setErrors((prev) => ({ ...prev, course: "" }));
    handleCloseModal();
  };
  

  const validateField = (field: keyof typeof errors, value: string) => {
    let error = "";
  
    if (field === "fullName") {
      if (!value.trim()) {
        error = "Full name is required.";
      } else if (/\d/.test(value)) {
        error = "Full name must not contain numbers.";
      }
    }
  
    if (field === "email") {
      if (!value.trim()) {
        error = "Email is required.";
      } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          error = "Email format is invalid.";
        } else if (value.length > 255) {
          error = "Email should not exceed 255 characters.";
        }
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

    if (!selectedCourse?.id) {
      newErrors.course = "Please select a course.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);

    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }

    try {
      if (!token) {
        setError("Please sign in to continue.");
        setIsSubmitting(false);
        return;
      }

      if (!courseId) {
        setError("Please select a course.");
        setIsSubmitting(false);
        return;
      }

      const response = await completeProfile(fullName, email, courseId, token);

      if (response.success) {
        console.log("Updated Profile Data:", {
          fullName: fullName,
          email: email,
          selectedCourse: { id: courseId },
        });

        setIsSuccess(true);

        setTimeout(() => {
          onClose(); // This will close the modal
          setIsSuccess(false); // Reset the success state after timeout
          router.push('/profile'); // Navigate to the profile page
        }, 2000);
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

  // const handleformCloseModal = () => {
  //   setIsModalOpen(false);
  //   sessionStorage.setItem('fromEditProfile', 'true'); // Flag set
  //   router.push('/profile');
  // };


  
  

  return (
    <>
 
    <div className={style.editmodalOverlay}>
      <div className={`${style.editModalContent} ${preview ? style.previewClass : ''}`}>
        {!preview && (
            <div className={style.EdittopHeader}>
              <BackButton />
              <h3>Edit Profile Information</h3>
            </div>
          )}
        {isSuccess ? (
            <div className={`${style.sucesstoast} ${style.show}`}>
             <Image src={SuccessIcon} alt="Error" className={style.warningIcon} />
             <div className={style.warningText}>
               <p>Profile Details Updated </p>
               <span>Your profile details has been updated successfully.</span>
           
             </div>
           </div>
        ) : null}

          {!preview ? (
            <>
              <p className={style.updatepara}>
                Update your details to keep your profile accurate and up to date.
              </p>
            </>
          ) : (
            <p>Verify Applicant’s Details</p>
          )}

        <form className={style.form}>
          <div className={style.inputmidWrapper}>
            <label className={style.label}>Your full name*</label>
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              className={`${style.inputField} ${errors.fullName ? style.errorBorder : ""}`}
            />
            {errors.fullName && (
              <>
                <span className={style.errorprofileIcon}>
                  <Image src={Errorcross} alt="ErrorIcon" priority />
                </span>
                <p className={style.errorMessage}>{errors.fullName}</p>
              </>
            )}
          </div>

          <div className={style.inputmidWrapper}>
            <label className={style.label}>Your email address*</label>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`${style.inputField} ${errors.email ? style.errorBorder : ""}`}
            />
            {errors.email && (
              <>
                <span className={style.errorprofileIcon}>
                  <Image src={Errorcross} alt="ErrorIcon" priority />
                </span>
                <p className={style.errorMessage}>{errors.email}</p>
              </>
            )}
          </div>

          <div className={style.inputmidWrapper}>
            <label className={style.label}>Your mobile number</label>
            <input
              type="text"
              placeholder="Mobile Number"
              value={user?.mobile || ""}
              readOnly
              className={style.inputField}
            />
          </div>
          {!preview && (
              <div className={style.inputmidWrapper}>
                <label className={style.label}>Which course are you interested in?*</label>
                <ul
                  className={`${style.selectcourse} ${errors.course ? style.errorBorder : ""}`}
                  onClick={handleOpenModal}
                >
                  <li>{selectedCourse?.name || "Select course"}</li>
                </ul>
                {errors.course && (
                  <>
                    <span className={style.errorprofileIcon}>
                      <Image src={Errorcross} alt="ErrorIcon" priority />
                    </span>
                    <p className={style.errorMessage}>{errors.course}</p>
                  </>
                )}
              </div>
            )}
          

          {!preview && (
          <button
            type="submit"
            className={style.EditsubmitButton}
            onClick={handleSubmit}
            disabled={loading || !isFormChanged()}
            // Disable if loading or form has not changed
          >
            Done
          </button>
          )}
        </form>
      </div>
    </div>

    <SelectCoursePopup
              isOpen={isModalOpen}
              onClose={handleCloseModal}
              onCourseSelect={handleCourseSelect}
              selectedCourse={selectedCourse}
              courses={courses}
            />
    </>

    
  );
}