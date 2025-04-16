'use client';

import { useState, useEffect } from "react";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useCourse } from "@/context/CourseContext";
import { getAllCourses } from "@/api/services/courses";
import { Errorcross } from "@/constants/images";
import Image from "next/image";
import { ProfileData } from "../../ types/type";
import style from "../AuthForm/signinUp.module.scss";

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

  profileData,
  setProfileData,
  setIsSubmitting,
  error,
  setError,
  loading,
  onClose,
}: CompleteProfileModalProps) {
  const { setSelectedCourse } = useCourse();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [modalSelectedCourse, setModalSelectedCourse] = useState<Course | null>(null);
  const [errors, setErrors] = useState<{ fullName?: string; email?: string; course?: string }>({});
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getAllCourses();
        if (Array.isArray(response.data)) {
          setAllCourses(response.data);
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

    if (field === "fullName") {
      if (/\d/.test(value)) {
        error = "Full name must not contain numbers.";
      }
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

    // Validate full name
    if (/\d/.test(fullName)) {
      newErrors.fullName = "Full name must not contain numbers.";
    }

    // Validate email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      newErrors.email = "Email format is invalid";
    } else if (email.length > 255) {
      newErrors.email = "Email should not exceed 255 characters";
    }

    // Validate course selection
    if (!modalSelectedCourse || modalSelectedCourse.name === "Select course") {
      newErrors.course = "Please select a valid course.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  const handleFormSubmit = () => {
    if (!validateForm()) {
      return; // Stop submission if validation fails
    }

    const updatedProfile: ProfileData = {
      fullName,
      email,
      selectedCourse: {
        id: modalSelectedCourse?.id ?? 0,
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
            validateField("fullName", e.target.value); // Dynamically validate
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
            validateField("email", e.target.value); // Dynamically validate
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
          onClick={() => {
            setIsModalOpen(true);
            validateField("course", ""); // Dynamically validate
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
            validateField("course", ""); // Dynamically validate
          }}
          selectedCourse={modalSelectedCourse}
          courses={allCourses}
        />
      </div>

      <button
        type="submit"
        className={style.verifyButton}
        disabled={loading || !fullName.trim() || !email.trim() || !modalSelectedCourse}
        onClick={handleFormSubmit}
      >
        {loading ? "Completing..." : "Complete my Profile"}
      </button>
    </>
  );
}
