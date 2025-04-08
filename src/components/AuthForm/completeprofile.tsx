'use client';

import { useState, useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
import style from "../AuthForm/signinUp.module.scss";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useCourse } from "@/context/CourseContext";
import { getAllCourses } from "@/api/services/courses";
import { usePathname } from "next/navigation";

interface CompleteProfileModalProps {
  handleCompleteProfile: (e: React.FormEvent, token: string | null) => void; // Accept token as an argument
}

export default function CompleteProfileModal({ handleCompleteProfile }: CompleteProfileModalProps) {
  const { data: session, status } = useSession();
  const { setSelectedCourse } = useCourse();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [modalSelectedCourse, setModalSelectedCourse] = useState<Course | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const isFormValid = fullName.trim() !== "" && email.trim() !== "" && modalSelectedCourse !== null;
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined" && status === "unauthenticated" && pathname !== "/login") {
      signIn(undefined, { callbackUrl: pathname });
    }
  }, [status, pathname]);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const response = await getAllCourses();
        if (Array.isArray(response.data)) {
          setAllCourses(response.data);
        } else {
          setError("Failed to load courses.");
        }
      } catch (error) {
        setError("Failed to load courses.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (status === "loading") return <p>Loading session...</p>;

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  const token = session?.accessToken || null; // Assuming the token is stored in session.accessToken

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCompleteProfile(e, token); // Pass token to parent function
  };

  return (
    <>
      <div className={style.inputmidWrapper}>
        <label className={style.label}>Your full name*</label>
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          className={style.inputField}
          onChange={(e) => setFullName(e.target.value)}
        />
      </div>

      <div className={style.inputmidWrapper}>
        <label className={style.label}>Your email address*</label>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          className={style.inputField}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className={style.inputmidWrapper}>
        <label className={style.label}>Which course are you interested in?*</label>
        <ul className={style.selectcourse} onClick={() => setIsModalOpen(true)}>
          <li>{modalSelectedCourse ? modalSelectedCourse.name : "Select course"}</li>
        </ul>
        <SelectCoursePopup
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCourseSelect={(course: Course) => {
            setModalSelectedCourse(course);
            setSelectedCourse(course);
            setIsModalOpen(false);
          }}
          selectedCourse={modalSelectedCourse}
          courses={allCourses}
        />
      </div>

      {!isFormValid && <div className={style.errorMessage}>Please fill in all fields.</div>}

      <button
        type="submit"
        className={style.verifyButton}
        disabled={!isFormValid || loading}
        onClick={handleFormSubmit}
      >
        {loading ? "Completing..." : "Complete my Profile"}
      </button>
    </>
  );
}
