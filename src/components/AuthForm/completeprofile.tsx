'use client';

import { useState, useEffect } from "react";
import style from "../AuthForm/signinUp.module.scss";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useCourse } from "@/context/CourseContext";
import { getAllCourses } from "@/api/services/courses";
import { Errorcross } from "@/constants/images";
import Image from "next/image";
import { ProfileData } from "../../ types/type"; // or just "@/types" if you have index.ts



interface CompleteProfileModalProps {
  handleCompleteProfile: (e: React.FormEvent) => void;
  profileData: ProfileData;
  setProfileData: React.Dispatch<React.SetStateAction<ProfileData>>;
  setIsSubmitting: React.Dispatch<React.SetStateAction<boolean>>; // ✅ Add this
}



export default function CompleteProfileModal({
  handleCompleteProfile,
  setProfileData,
  setIsSubmitting,
}: CompleteProfileModalProps) {
  const { setSelectedCourse } = useCourse();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [modalSelectedCourse, setModalSelectedCourse] = useState<Course | null>(null);
  const [errors, setErrors] = useState<{ fullName?: string; email?: string; course?: string }>({});
  const [loading, setLoading] = useState<boolean>(false);
  const formIsValid =
  fullName.trim() !== "" &&
  email.trim() !== "" &&
  modalSelectedCourse !== null;


  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const response = await getAllCourses();
        if (Array.isArray(response.data)) {
          setAllCourses(response.data);
        } else {
          throw new Error("Failed to load courses.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const resetFieldError = (field: keyof typeof errors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};
    if (!fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    if (!modalSelectedCourse) newErrors.course = "Please select a course.";
  
    if (Object.keys(newErrors).length > 0) {
      console.log("Validation Errors:", newErrors);
      setErrors(newErrors);
      return;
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
           
            resetFieldError("fullName");
          }}
          className={`${style.inputField} ${errors.fullName ? style.errorBorder : ""}`}
        />
        {errors.fullName && (
          <span className={style.errorprofileIcon} onClick={() => resetFieldError("fullName")}>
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
            resetFieldError("email");
          }}
          className={`${style.inputField} ${errors.email ? style.errorBorder : ""}`}
        />
        {errors.email && (
          <span className={style.errorprofileIcon} onClick={() => resetFieldError("email")}>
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
            resetFieldError("course");
          }}
        >
          <li>{modalSelectedCourse ? modalSelectedCourse.name : "Select course"}</li>
        </ul>
        {errors.course && (
          <span className={style.errorprofileIcon} onClick={() => resetFieldError("course")}>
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
            setProfileData((prev) => ({
              ...prev,
              selectedCourse: course,
            }));
            resetFieldError("course");
            setIsModalOpen(false);
          }}
          
          selectedCourse={modalSelectedCourse}
          courses={allCourses}
        />
      </div>

      <button
  type="submit"
  className={style.verifyButton}
  disabled={loading || !formIsValid}
  onClick={handleFormSubmit}
>
  {loading ? "Completing..." : "Complete my Profile"}
</button>
    </>
  );
}
