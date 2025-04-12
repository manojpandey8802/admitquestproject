import fetchClient from '../utils/fetchClient';
import { signOut } from "next-auth/react"; // Add this at the top if not already imported


// Define payload and response structures
interface SignupPayload {
  mobile: string;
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

// Signup Function
export const signup = async ({ mobile }: SignupPayload): Promise<AuthResponse> => {
  try {
    const response = await fetchClient("/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile }),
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

type ProfileData = {
  fullName: string;
  email: string;
  selectedCourse: {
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

export const completeProfile = async (
  name: string,
  email: string,
  courseId: number,
  accessToken: string
): Promise<CompleteProfileResponse> => {
  try {
    console.log("Calling completeProfile with:", { name, email, courseId });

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

    console.log("Profile update response:", response);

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
  data?: {
    id: string;
    name: string | null;
    mobile?: string; // Make mobile optional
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

    // Log the response for debugging
    console.log("User profile response:", response);

    // Return success even if mobile is missing
    return { success: true, data: response };
  } catch (error: any) {
    console.error("Error fetching user profile:", error.message || error);

    // Handle specific error cases
    if (error.message === "Network Error") {
      return { success: false, message: "network" };
    }

    if (error.message === "User not found") {
      console.error("User not found. Signing out...");
      await signOut({ redirect: false }); // Sign out without redirecting
      return { success: false, message: "not_found" };
    }

    // Handle unknown errors
    console.error("An unknown error occurred. Signing out...");
    await signOut({ redirect: false }); // Sign out without redirecting
    return { success: false, message: "An unknown error occurred" };
  }
};
