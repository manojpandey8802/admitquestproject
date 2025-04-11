import fetchClient from '../utils/fetchClient';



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

    return response; // Return response if signup is successful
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
      headers: { "Content-Type": "application/json" }, // Ensure headers are included
      body: JSON.stringify({ mobile }), // Send mobile for sign-in
    });

    // Return the response without handling tokens
    return response;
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

    return response;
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

    return response;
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

    return { success: true, data: response };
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
  data?: { name: string; email: string };
  errorType?: "not_found" | "network";
}> => {
  try {
    const response = await fetchClient("/users/profile", {
      method: "GET",
      headers: {
        Authorization: `${accessToken}`,
      },
    });

    const result = await response.json();

    if (result?.error === "User not found") {
      return { success: false, errorType: "not_found" };
    }

    return { success: true, data: result };
  } catch (error) {

    return { success: false, errorType: "network" };
  }
};







export const refreshAccessToken = async (): Promise<AuthResponse | null> => {
  try {
    const response = await fetchClient("/auth/refresh-token", {
      method: "POST",
      credentials: "include", // if refresh token is in HttpOnly cookie
    });

    if (!response.ok) {
      throw new Error("Refresh token failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Refresh token error:", error);
    return null;
  }
};




// Logout Function
export const logout = (): void => {
  // Clear token from cookies
  document.cookie = "authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie = "refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  
  console.log('🚪 Logged out');
};