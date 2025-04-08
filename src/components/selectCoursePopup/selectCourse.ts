// src/types/course.ts
export interface Course {
    id: number;
    name: string;
    slug: string;
    display_name: string;
    short_name: string;
}

export interface CourseSelectorProps {
    courses: Course[];
    onCourseSelect: (course: Course) => void;
    isOpen: boolean;
    onClose: () => void;
    selectedCourse: Course | null;
  }