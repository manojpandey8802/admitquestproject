'use client';

import { useState  } from "react";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useCourse } from "@/context/CourseContext";
import { Errorcross } from "@/constants/images";
import Image from "next/image";
import { ProfileData } from "../../ types/type";
import style from "../AuthForm/signinUp.module.scss";
import { formValidationSchema } from "../../types/validationschema"; // Import the schema
interface CompleteProfileModalProps {
  profileData: ProfileData;
  setProfileData: React.Dispatch<React.SetStateAction<ProfileData>>;
  setIsSubmitting: React.Dispatch<React.SetStateAction<boolean>>;
  error: string;
  setError: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  onClose?: () => void;
}

export default function CompleteProfileModal({
  setProfileData,
  setIsSubmitting,
  loading,
}: CompleteProfileModalProps) {
  const { selectedCourse, setSelectedCourse, courses } = useCourse();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
 const [errors, setErrors] = useState<{ fullName?: string; email?: string; course?: string }>({});
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setErrors((prev) => ({ ...prev, course: "" }));
    handleCloseModal();
  };
  
  const cleanedSelectedCourse = {
    id: selectedCourse?.id,
    name: selectedCourse?.name,
  };

  const validateField = (field: keyof typeof errors, value: string) => {
    const { error } = formValidationSchema.validate(
      { [field]: value },
      { abortEarly: false } 
    );
  
    let errorMessage = "";
  
    if (error) {
      const fieldError = error.details.find((detail) => detail.path[0] === field);
      if (fieldError) {
        errorMessage = fieldError.message;
      }
    }
    setErrors((prev) => ({ ...prev, [field]: errorMessage }));
  };
  const validateForm = () => {
    const { error } = formValidationSchema.validate(
      {
        fullName,
        email,
        selectedCourse: cleanedSelectedCourse, 
      },
      { abortEarly: false }
    );
  
    if (error) {
 
      const newErrors: typeof errors = {};
      error.details.forEach((detail) => {
        let field = detail.path[0];
        if (field === "selectedCourse") field = "course";
        newErrors[field as keyof typeof errors] = detail.message;
      });
  
      setErrors(newErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleFormSubmit = () => {
    const isValid = validateForm();
    if (!isValid) return;
    const updatedProfile: ProfileData = {
      fullName,
      email,
      selectedCourse: {
        id: selectedCourse?.id ?? 0,
      },
    };
    setProfileData(updatedProfile);
    setIsSubmitting(true);
  };
  return (
    <>
      {/* Full Name Field */}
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

      {/* Email Field */}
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

      {/* Course Selection Field */}
      <div className={style.inputmidWrapper}>
        <label className={style.label}>Which course are you interested in?*</label>
        <ul
          className={`${style.selectcourse} ${errors.course ? style.errorBorder : ""}`}
          onClick={handleOpenModal}
        >
          <li>{selectedCourse ? selectedCourse.name : "Select course"}</li>
        </ul>
        {errors.course && (
          <span className={style.errorprofileIcon}>
            <Image src={Errorcross} alt="ErrorIcon" priority />
          </span>
        )}
        {errors.course && <p className={style.errorMessage}>{errors.course}</p>}



      </div>

      <button
        type="button" // Change from submit to button
        onClick={handleFormSubmit} // Call your validation+submit function
        className={style.verifyButton}
        disabled={loading || !fullName.trim() || !email.trim() || !selectedCourse}
      >
        {loading ? "Completing..." : "Complete my Profile"}
      </button>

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