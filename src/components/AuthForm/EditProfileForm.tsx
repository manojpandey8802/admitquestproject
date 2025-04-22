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
import ClientRouteTracker from "../../app/ClientRouteTracker";

export default function EditProfileForm({
  profileData,
  setIsSubmitting,
  setError,
  loading,
  onClose,
}: EditProfileFormProps) {
  const { user } = useUser();
  const router = useRouter();
  const { selectedCourse, setSelectedCourse, courses } = useCourse();
  const { data: session } = useSession();
  const token = session?.accessToken;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  // Extract initial values once
  const initialFullName = profileData.fullName || user?.name || "";
  const initialEmail = profileData.email || user?.email || "";
  const initialCourseIdRef = useRef<number | null>(null);



  // State for form fields
  const [fullName, setFullName] = useState(initialFullName);
  const [email, setEmail] = useState(initialEmail);
  const redirectUrl = localStorage.getItem("redirectAfterProfile") || "/";


  // Derived course ID
  const courseId = selectedCourse?.id;
  // Check if form has changed
  const isFormChanged = () => {
    const nameChanged = fullName.trim() !== initialFullName.trim();
    const emailChanged = email.trim() !== initialEmail.trim();
  
    // Log the selected course ID and initial course ID for debugging
    console.log("selectedCourse?.id:", selectedCourse?.id);
    console.log("initialCourseIdRef.current:", initialCourseIdRef.current);

    const courseChanged = selectedCourse?.id !== initialCourseIdRef.current;

    // Log the state of changes
    console.log("nameChanged:", nameChanged);
    console.log("emailChanged:", emailChanged);
    console.log("courseChanged:", courseChanged); // Check if this is `true` when you change the course
  
    // Ensure all fields are filled (name, email, course)
    const allFieldsFilled = fullName.trim() !== "" || email.trim() !== "" || courseChanged;


    // Log if all fields are filled
    console.log("All fields filled:", allFieldsFilled);

    // Button should be enabled if any field is changed and all fields are filled
    return allFieldsFilled && (nameChanged || emailChanged || courseChanged);
};

useEffect(() => {
  if (initialCourseIdRef.current === null && (profileData?.CourseId || selectedCourse?.id)) {
    initialCourseIdRef.current = profileData.CourseId || selectedCourse?.id || null;
    console.log("Initial course ID set in ref:", initialCourseIdRef.current);
  }
}, [profileData?.CourseId, selectedCourse?.id]);


  
  
    const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    course?: string;
  }>({});
  
  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => {
        setIsSuccess(false);
      }, 5000); // 5000ms = 5s
  
      return () => clearTimeout(timer); // cleanup if component unmounts
    }
  }, [isSuccess]);
  



  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleCourseSelect = (course: Course) => {
    console.log("Selected Course:", course);  // Log the selected course
    setSelectedCourse(course); // Ensure this is updating correctly
    setErrors((prev) => ({ ...prev, course: "" }));
    handleCloseModal();
};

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
        setIsSuccess(true);  
          setTimeout(() => {
            onClose(); // This will call handleCloseModal from parent
            setIsSuccess(false); // Optional: reset the success state
            router.push(redirectUrl);
          }, 3000);
          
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

  const handleformCloseModal = () => {
    setIsModalOpen(false);
   
    router.push(redirectUrl); // Redirect to homepage
  };

  return (
    <>
    <ClientRouteTracker />
    <div className={style.modalOverlay}>
      <div className={style.editModalContent}>
        <div className={style.EdittopHeader}>
          <BackButton onClick={handleformCloseModal} />
          <h3>Edit Profile Information</h3>
        </div>
        {isSuccess ? (
            <div className={`${style.sucesstoast} ${style.show}`}>
             <Image src={SuccessIcon} alt="Error" className={style.warningIcon} />
             <div className={style.warningText}>
               <p>Profile Details Updated </p>
               <span>Your profile details has been updated successfully.</span>
           
             </div>
           </div>
        ) : null}

        <p className={style.updatepara}>
          Update your details to keep your profile accurate and up to date.
        </p>

        <form className={style.form}>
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
              onChange={(e) => {
                setEmail(e.target.value);
                validateField("email", e.target.value);
              }}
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
          

          <button
  type="submit"
  className={style.EditsubmitButton}
  onClick={handleSubmit}
  disabled={loading || !isFormChanged()} // Disable if loading or form has not changed
>
  Done
</button>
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
