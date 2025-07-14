import fetchClient from '../utils/fetchClient';
import { signOut } from "next-auth/react"; // Add this at the top if not already imported
import { OrderDataResponse } from "@/ types/type";


// Define payload and response structures
interface SignupPayload {
  mobile: string;
  lead_utm_source?: string | null;
  lead_utm_medium?: string | null;
  lead_utm_campaign?: string | null;
}

interface SigninPayload {
  mobile: string;
}

interface AuthResponse {
  data: {
    accessToken: string;
    refreshToken?: string;
    student?: {
      id: string;
      name: string | null;
      mobile: string;
      email: string | null;
      is_email_verified?: boolean;
      course_id: number;
    };
  };
  message?: string;
  error?: string | undefined;
}


type ProfileData = {
  fullName: string;
  email: string;
  selectedCourse?: {
    id: number;
    name: string; // Add other relevant fields as necessary
  };
  // Add any other fields that are part of the profile data
};

type CompleteProfileResponse = {
  success: boolean;
  data?: ProfileData; // Use the ProfileData type here
  message?: string;
  error?: string; // Add the error property
};

// Signup Function
export const signup = async ({mobile,  lead_utm_source,
  lead_utm_medium,
  lead_utm_campaign, }: SignupPayload): Promise<AuthResponse> => {
  try {
      const body: SignupPayload = { mobile };
      if (lead_utm_source) body.lead_utm_source = lead_utm_source;
      if (lead_utm_medium) body.lead_utm_medium = lead_utm_medium;
      if (lead_utm_campaign) body.lead_utm_campaign = lead_utm_campaign;
     const response = await fetchClient("/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    return response as AuthResponse; // Assert the response type to AuthResponse
  } catch (error: unknown) {
    console.error("Signup failed:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    if (errorMessage.includes("Mobile number") && errorMessage.includes("already exists")) {
      throw new Error("Mobile number already exists");
    }
    throw new Error(errorMessage || "Signup failed. Please try again.");
  }
};

// Signin Function
export const signin = async ({ mobile }: SigninPayload): Promise<AuthResponse> => {
  try {
    const response = await fetchClient('/auth/signin', {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile }),
    });

    return response as AuthResponse;
  } catch (error) {
    console.error('Signin failed:', error);
    throw error;
  }
};

export const verifyOtp = async ({ otp, mobile }: { otp: string; mobile: string }): Promise<AuthResponse> => {
  try {
    const response = await fetchClient("/auth/otp/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ otp, mobile }),
    });

    return response as AuthResponse;
  } catch (error) {
    throw error
  }
};

export const resendOtp = async ({ mobile }: { mobile: string }): Promise<AuthResponse> => {
  try {
    const response = await fetchClient("/auth/otp/resend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile }),
    });

    return response as AuthResponse;
  } catch (error) {
    throw error;
  }
};


export const completeProfile = async (
  name: string,
  email: string,
  courseId: number,
  accessToken: string
): Promise<CompleteProfileResponse> => {
  try {
    if (
      !accessToken ||
      typeof accessToken !== "string" ||
      accessToken.split(".").length !== 3
    ) {
      throw new Error("Invalid or missing access token.");
    }

    if (!courseId) {
      throw new Error("Course ID is missing.");
    }

    const response = await fetchClient("/users/profile", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `${accessToken}`, // updated
      },
      body: JSON.stringify({
        name,
        email,
        course_id: courseId,
      }),
    });

    

    return { success: true, data: response as ProfileData };
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Error in completeProfile:", error.message);
      return { success: false, message: error.message };
    } else {
      console.error("Unknown error in completeProfile:", error);
      return { success: false, message: "An unknown error occurred." };
    }
  }
};

export const getUserProfile = async (accessToken: string): Promise<{
  success: boolean;
  user?: {
    id: string;
    name: string | null;
    mobile?: string;
    email: string | null;
    is_email_verified?: boolean;
    course_id: number;
  };
  message?: string;
}> => {
  try {
    const response = await fetchClient("/users/profile", {
      method: "GET",
      headers: {
        Authorization: `${accessToken}`,
      },
    });

    const { user, message } = response;
    return { success: true, user, message };
  } catch (error: unknown) {
    console.error("Error fetching user profile:", error);

    // Narrow down the error type
    if (error instanceof Error) {
      if (error.message === "Network Error") {
        return { success: false, message: "network" };
      }

      if (error.message === "User not found") {
        await signOut({ redirect: false });

      }

      return { success: false, message: error.message };
    }

    // Fallback for non-Error objects
    return { success: false, message: "An unknown error occurred" };
  }
};

// upload profile image

export const uploadProfilePicture = async (
  file: File,
  token: string
): Promise<{
  success: boolean;
  message: string;
  imageUrl?: string;
}> => {
  const formData = new FormData();
  formData.append("file", file, file.name); // API field must match backend

  try {
    const jsonResponse = await fetchClient("/users/profile/upload-profile-picture", {
      method: "POST",
      headers: {
        Authorization: `${token}`, // Don't add Content-Type here
      },
      body: formData,
    });

    return {
      success: true,
      message: jsonResponse.message || "Upload successful",
      imageUrl: jsonResponse.imageUrl,
    };
  } catch (error) {
    console.error("Error during upload:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Upload failed due to unknown error.",
    };
  }
};


// services/orderService.ts

export const orderDataFetched = async (token: string): Promise<OrderDataResponse> => {
  try {
    const response = await fetchClient('/users/order', {
      method: 'GET',
      headers: {
        Authorization: `${token}`,
      },
    });

    const { data, message } = response;

    if (!data) {
      return { success: false, message: 'No data found' };
    }

    return { success: true, data, message };
  } catch (error: unknown) {
    console.error('Error fetching order data:', error);

    if (error instanceof Error) {
      if (error.message === 'Network Error') {
        return { success: false, message: 'Network Error' };
      }

      return { success: false, message: error.message };
    }

    return { success: false, message: 'An unknown error occurred' };
  }
};


export const updateProfileSection = async (token: string, section: string, data: FormData | object) => {
  const isFormData = data instanceof FormData;

  const response = await fetchClient("/users/profile-details", {
    method: "PATCH",
    headers: {
      Authorization: token,
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
    },
    body: isFormData ? data : JSON.stringify(data),
  });

  // If your API returns a success property, you can check for errors like this:
  if (response && response.success === false) {
    throw new Error(response.message || "Failed to update profile");
  }

  return response;
};



// getProfileDetails

export const getProfileDetails = async (token: string) => {
  try {
    const response = await fetchClient("/users/profile-details", {
      method: "GET",
      headers: {
        Authorization: `${token}`,
      },
    });

    if (!response || !response.data) {
      throw new Error(response?.message || "Failed to fetch profile details");
    }

    return response.data;
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Error fetching profile details:", error.message);
    } else {
      console.error("Error fetching profile details:", error);
    }
    throw error;
  }
};








