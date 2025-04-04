import { useState, useEffect } from "react";
import style from "../AuthForm/signinUp.module.scss";
import SelectCoursePopup from "@/components/SelectCoursePopup/SelectCoursePopup";
import { Course } from "@/components/SelectCoursePopup/selectCourse";
import BackButton from "@/components/BackButton/BackButton";
import { useRouter, useSearchParams } from "next/navigation";
import { useCourse } from "@/context/CourseContext";
import { getAllCourses } from "@/api/services/courses";

export default function CompleteProfileModal(){
const { selectedCourse, setSelectedCourse } = useCourse(); // Global course state
const [isModalOpen, setIsModalOpen] = useState(false);
const [showWarning, setShowWarning] = useState(false);
const [firstFiveCourses, setFirstFiveCourses] = useState<Course[]>([]); // First 5 courses
const [remainingCourses, setRemainingCourses] = useState<Course[]>([]); // Remaining courses
const [modalSelectedCourse, setModalSelectedCourse] = useState<Course | null>(null); // Course selected from modal
interface completeprofile {
  error: string;
  setError: React.Dispatch<React.SetStateAction<string>>;

}

const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course); // Update global selected course
    setShowWarning(false); // Hide warning
  };

  const handleModalCourseSelect = (course: Course) => {
    setModalSelectedCourse(course); // Update modal-selected course
    setSelectedCourse(course); // Update global selected course
    setIsModalOpen(false); // Close modal
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

    useEffect(() => {
      const fetchCourses = async () => {
        try {
          const response = await getAllCourses();
          if (Array.isArray(response.data)) {
            setFirstFiveCourses(response.data.slice(0, 5)); // First 5 courses
            setRemainingCourses(response.data.slice(5)); // Remaining courses for modal
          } else {
            console.error("Error: Response is not an array");
          }
        } catch (error) {
          console.error("Error fetching courses:", error);
        }
      };
  
      fetchCourses();
    }, []);

    return (
        <>
        <div className={style.inputgroup}>
          <div className={style.inputmidWrapper}>
            <label className={style.label}>Your full name*</label>
            <input
              type="text"
              placeholder="Full Name"
              className={style.inputField}
            />
          </div>

          <div className={style.inputmidWrapper}>
            <label className={style.label}>Your email address*</label>
            <input
              type="text"
              placeholder="Full Name"
              className={style.inputField}
            />
          </div>

          <div className={style.inputmidWrapper}>
            <label className={style.label}>Which course are you interested in?*</label>
            <SelectCoursePopup
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onCourseSelect={handleModalCourseSelect} // Update modal-selected course
                selectedCourse={modalSelectedCourse} // Pass modal-selected course
                courses={remainingCourses} // Pass only remaining courses to modal
            />
          </div>
  
  
    
        </div>
   
       
    </>
    );
}