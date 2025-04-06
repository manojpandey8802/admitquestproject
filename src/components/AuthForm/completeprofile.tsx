import { useEffect, useState } from "react";
import { useSession, signIn } from "next-auth/react";
import style from "../AuthForm/signinUp.module.scss";
import SelectCoursePopup from "../../components/selectCoursePopup/SelectCoursePopup";
import { Course } from "../../components/selectCoursePopup/selectCourse";
import { useCourse } from "@/context/CourseContext";
import { getAllCourses } from "@/api/services/courses";

export default function CompleteProfileModal() {
  const { data: session, status } = useSession();
  const { selectedCourse, setSelectedCourse } = useCourse();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [firstFiveCourses, setFirstFiveCourses] = useState<Course[]>([]);
  const [remainingCourses, setRemainingCourses] = useState<Course[]>([]);
  const [modalSelectedCourse, setModalSelectedCourse] = useState<Course | null>(null);


  useEffect(() => {
    if (typeof window !== "undefined" && status === "unauthenticated") {
      signIn(undefined, { callbackUrl: "/login" });
    }
  }, [status]);
  

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getAllCourses();
        if (Array.isArray(response.data)) {
          setFirstFiveCourses(response.data.slice(0, 5));
          setRemainingCourses(response.data.slice(5));
        } else {
          console.error("Error: Response is not an array");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  if (status === "loading") return <p>Loading...</p>;

  return (
    <>
      <div className={style.inputmidWrapper}>
        <label className={style.label}>Your full name*</label>
        <input
          type="text"
          placeholder="Full Name"
          className={style.inputField}
        />
      </div>

      <div className={style.inputmidWrapper}>
        <label className={style.label}>Your full name*</label>
        <input
          type="text"
          placeholder="Full Name"
          className={style.inputField}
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
          courses={remainingCourses}
        />
      </div>
    </>
  );
}
