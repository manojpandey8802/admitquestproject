// src/types/type.ts

export interface ProfileData {
  fullName: string;
  email: string;
  selectedCourse: { id: number };
  selectedCourseName?: string;
  CourseId?: number;

}

export interface EditProfileFormProps {
  profileData: ProfileData;
  setProfileData: (data: ProfileData) => void; // ✅ Custom setter function
  setIsSubmitting: React.Dispatch<React.SetStateAction<boolean>>;
  error?: {
    fullName?: string;
    email?: string;
    course?: string;
  };
  setError: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  onClose: () => void;
  isOpen?: boolean;
  onInputChange?: (type: string, value: string) => void;
  onValidationError?: (errors: { fullName?: string; email?: string; course?: string }) => void;

}


export interface CourseData {
  id: number;
  name: string;
  slug?: string;
  display_name?: string;
  short_name?: string;
}





export type Institute = {
  display_name: string;
  city_name: { name: string };
  state_name: { name: string };
  logo : string;


};

export type Course = {
  name: string;
};



export type Application = {
    id: string;
    institute_id: number;
    course_id : number;
    institutePrograms: {
      id: number;
      institute_course_name: string;
    }[];
    institute: {
      name: string;
      city_name: { name: string };
      state_name: { name: string };
      logo : string;
    };
    course: {
      name: string;
    };
  };

export type Cart = {
  applications: Application[];
  final_amount: number;
  discount_amount: number;
  platform_fees: string;
  platform_fees_discount: string;
  total_amount: number;
  application_discount_amount: number;
};

export type Order = {
  id: number;
  order_no: string | null;
  amount: number;
  cart: Cart;
  status: string;
};

export type OrderDataResponse = {
    success: boolean;
    data?: {
      orders: Order[];
    };
    message?: string;
  };

