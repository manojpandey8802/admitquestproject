export interface Cart {
 
        application_discount_amount: number;
        coupon_id: string | null;
        created_at: string;
        deleted_at: string | null;
        discount_amount: number;
        final_amount: number;
        gst_amount: number;
        gst_percentage: number;
        id: number;
        platform_fees: number;
        platform_fees_discount: number;
        student_id: number;
        total_amount: number;
        total_discount_amount: number;
        total_platform_fees: number;
        updated_at: string;
        coupon: {
            capping: string;
            code: string;
            discount: string;
            id: number;
            status: string;
            type: string | null;
            type_discount: string;
            type_id: string | null;
        }
}


export interface ActivePackage {
    applications_count: number;
    course_id: number;
    created_at: string;
    id: number;
    institute_ids: string;
    name: string;
    price: string;
    status: string;
    total_amount: string;
    institutes:[{
        id: number;
            city_name: string;
            display_name: string;
            google_rating: number;
            logo: string;
            name: string;
            state_name: string;
    }]
}

export type ActivePackages = ActivePackage[];


export interface Application {
    added_by: string;
    cart_id: number;
    course: {
        id: number;
        name: string;
        display_name: string;
        short_name: string;
    };
    course_id: number;
    created_at: string;
    deleted_at: string | null;
    final_amount: string;
    id: number;
    institute: {
        id: number;
        name: string;
        display_name: string;
        logo: string;
        city_id: number;
        state_id: number;
        country_id: number;
        created_at: string;
        updated_at: string;
        city_name:{
            id: number;
            name: string;
        }
        state_name:{
            id: number;
            name: string;
        }
    };
    institute_course_summary: {
        id: number;
        institute_id: number;
        course_id: number;
        discount_amount: string;
        total_amount: string;
        created_at: string;
        updated_at: string;
        last_date_to_apply: Date;
    };
    institute_course_summary_id: number;
    package_ids: string[];
    institute_id: number;
    institutePrograms: [{
        id: number;
        course_id: number;
        program_id: number;
        institute_id: number;
        institute_course_name: string;
        created_at: string;
        updated_at: string;
        institute_program_id: number;
    }];
    institute_program_id: number;
    payable_amount: string;
    status: string;
    student_id: number;
    updated_at: string;
    packages : [{
        id: number;
        course_id: number;
        extraValue: number;
        name: string;
        other_institutes:[{
            id: number;
            city_name: string;
            display_name: string;
            google_rating: number;
            logo: string;
            name: string;
            state_name: string;
            institute_ranking:[{
                out_of:number;
                rank:number;
                ranking_body:string;
            }];
            institute_course_summary: Array<{
                id: number;
                course_id: number;
                average_package: string;
                exam_ids: string;
                fees_avg: string;
                fees_max: string | null;
                fees_min: string | null;
            }>;
            program_ids: [{
                id: number;
                program_id: number;
            }]
        }]
    }]
}


export interface Data {
        active_packages : ActivePackages;
        applications: Application[];
        cart: Cart;
    
}