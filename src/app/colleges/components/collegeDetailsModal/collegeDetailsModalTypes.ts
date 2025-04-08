export interface CollegeDetailsModalProps {
    instituteId: number | null;
    onClose: () => void;
  }
  
  export interface collegeCardTypes {
    name: string;
    id: number;
    logo: string;
    google_rating: number;
    state_id: number;
    city_id: number;
    city_name: {
      id: number;
      name: string;
    };
    courseSummaries: [
      {
        id: number;
        course_id: number;
        fees_min: number;
        fees_max: number;
        fees_avg: number;
        average_package: number;
        highest_package: number;
        last_date_to_apply: Date;
        discount_amount: number;
        total_amount: number;
        final_amount: number;
        faculty_to_student_ratio: number;
        exam_ids: number;
        course: {
          duration: string;
        };
        roi: string;
      }
    ];
    rankings: [
      {
        id: number;
        rank: number;
        out_of: number;
        year: number;
        ranking_body: string;
      }
    ];
  
    instituteFeatures: [
      {
        id: number;
        feature_id: number;
        certified_by: string;
        value: string;
        feature: {
          id: number;
          name: string;
          type: string;
        };
      }
    ];
    programs: {
      count: number;
      list: [
        {
          program_id: number;
          institute_program_id: number;
          name: string;
        }
      ];
    };
    features: {
      admitquest: string[];
      college: string[];
      portals: string[];
    };
  }