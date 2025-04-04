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
      email?: string;
      is_email_verified?: boolean; 
    };
  };
  message?: string;
  error?: string | undefined;
}



let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

export const getAccessToken = () => accessToken;

export const decodeToken = (token: string) => {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch (e) {
    console.error("Invalid token:", e);
    return null;
  }
};

export const isTokenExpiringSoon = () => {
  const token = getAccessToken();
  if (!token) return true;

  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) return true;

  const currentTime = Math.floor(Date.now() / 1000);
  return decoded.exp - currentTime < 120; // 🔄 Less than 2 minutes remaining
};

export const refreshAccessToken = async () => {
  try {
    console.log(" Refreshing token...");
    const response = await fetchClient("/api/auth/refresh-token", {
      method: "POST",
      credentials: "include", // ✅ Sends HttpOnly Cookie automatically
    });

    if (!response.ok) {
      console.error("Refresh token failed");
      setAccessToken(null);
      return null;
    }

    const data = await response.json();
    setAccessToken(data.accessToken); // Store new access token in memory
    console.log("Token refreshed successfully!");
    return data.accessToken;
  } catch (error) {
    console.error(" Refresh token error:", error);
    return null;
  }
};

export const startTokenRefreshLoop = () => {
  setInterval(async () => {
    if (isTokenExpiringSoon()) {
      console.log("⏳ Token expiring soon... Refreshing...");
      await refreshAccessToken();
    }
  }, 120000); // 🔄 Refresh every 2 minutes
};


// Signup Function
export const signup = async ({ mobile }: SignupPayload): Promise<AuthResponse> => {
  try {
    const response = await fetchClient("/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile }),
    });

    return response; // Return response if signup is successful
  } catch (error: any) {
    console.error("Signup failed:", error);
    const errorMessage = error?.message || "";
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
    const response = await fetchClient("/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ otp, mobile }),
    });

    return response;
  } catch (error) {
    throw error
  }
};



// Logout Function
export const logout = (): void => {
  // Clear token from cookies
  document.cookie = "authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie = "refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  
  console.log('🚪 Logged out');
};