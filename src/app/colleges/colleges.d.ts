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
  state_name: {
    id: number;
    name: string;
    shortname: string;
  };
  institutePrograms: [{
    id: number;
    program: {
    id: number;
    name: string;
    }
    program_id:number;

  }];
  institute_recruiters:[{
    recruiter_id: number;
    recruiter:{
      icon: string;
      id:number;
      name:string;
    }
  }];
  courseSummaries: [
    {
      id: number;
      course_id: number;
      course_name: string;
      fees_min: string;
      fees_max: number;
      fees_avg: number;
      average_package: number;
      highest_package: number;
      last_date_to_apply: string;
      discount_amount: number;
      total_amount: number;
      final_amount: number;
      faculty_to_student_ratio: number;
      exam_ids: number;
      course: {
        duration: string;
        short_name: string;
        slug: string;
      };
      roi: string;
    }
  ];
  institute_rank: [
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
  course: {
    id: number;
    name: string;
    display_name: string;
    short_name: string;
    slug: string;
  };
  courses: [
    {
      id: number;
      name: string;
      display_name: string;
      short_name: string;
      slug: string;
    }
  ];
  institute_images: {
    total_count: number;
    images: [
      {
        file_name: string;
        id: number;
        is_featured: number;
        media_type: string;
        status: string;
        title: string;
      }
    ];
  };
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

  institute_ratings: [
    {
      id: number;
      admission_rating: number;
      club_rating: number;
      course_rating: number;
      faculty_rating: number;
      hostel_rating: number;
      infrastructure_rating: number;
      overall_rating: number;
      placement_rating: number;
      status: string;
      total_rating_count: number;
    }
  ];
  similar_colleges: [{
    city_name:{
      id: number;
      name: string;
    }
    display_name: string;
    id: number;
    logo: string; 
    name: string;
    slug: string;
    institute_rank: [
      {
        id: number;
        rank: number;
        out_of: number;
        year: number;
        ranking_body: string;
      }
    ];
    google_rating: number;
    state_name: {
      id: number;
      name: string;
    }
    slug: string;
  }];
}
export interface instituteTypes {
  id: number;
  google_rating: number;
  institute_rank: [
    {
      id: number;
      out_of: number;
      rank: number;
      ranking_body: string;
      year: number;
    }
  ];
  courseSummaries: [
    {
      id: number;
      course_id: number;
      course_name: string;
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
  logo: string;
  name: string;
  city_name: { id: number; name: string };
  state_name: { id: number; name: string };
}

export interface StateData {
  institute_count: number;
  state_id: number;
  state_name: string;
  state_slug: string;
}

export interface IndiaMapProps {
  selectedStates: StateData[];
  onStateClick: (state: string) => void;
  stateData: Array<{
    state_name: string;
    institute_count: number;
  }>;
  isAddingState?: boolean;
}

// Simplified GeoFeature interface
export interface GeoFeature {
  type: string;
  properties: {
    name: string;
  };
  geometry: {
    type: string;
    coordinates: unknown[];
  };
}
