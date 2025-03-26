// src/types/course.ts
export interface Course {
    id: number;
    name: string;
}

export interface CourseSelectorProps {
    courses: Course[];
    onCourseSelect: (course: Course) => void;
    isOpen: boolean;
    onClose: () => void;
    selectedCourse: Course | null;
  }