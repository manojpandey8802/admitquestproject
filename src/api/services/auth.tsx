import fetchClient from '../utils/fetchClient';

// Define payload and response structures
interface SignupPayload {
  mobile: string;
}

interface SigninPayload {
  mobile: string;
}

interface AuthResponse {
  token: string;
  refreshToken?: string;
  user?: { id: string; name: string; mobile: string };
}

// Helper function to save tokens
const saveTokens = (token: string, refreshToken?: string) => {
  localStorage.setItem('authToken', token);
  if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
};

// Decode JWT Token
const decodeToken = (token: string) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    console.error('Invalid token:', e);
    return null;
  }
};

// Check if token is expiring soon (2 mins buffer)
const isTokenExpiringSoon = (token: string) => {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) return true;

  const currentTime = Math.floor(Date.now() / 1000);
  return decoded.exp - currentTime < 120;
};

// Refresh Token Function
export const refreshAccessToken = async (): Promise<string> => {
  const refreshToken = localStorage.getItem('refreshToken');

  if (!refreshToken) throw new Error('No refresh token available');

  try {
    const response = await fetchClient('/auth/refresh-token', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });

    if (response.token) {
      saveTokens(response.token, response.refreshToken);
      console.log(' Token refreshed successfully');
      return response.token;
    }
    throw new Error('Failed to refresh token');
  } catch (error) {
    console.error(' Refresh token failed:', error);
    logout();
    throw error;
  }
};

// Ensure token is fresh before making requests
export const ensureFreshToken = async (): Promise<string> => {
  const token = localStorage.getItem('authToken');
  if (token && isTokenExpiringSoon(token)) {
    console.warn('🔄 Token expiring soon, refreshing...');
    return await refreshAccessToken();
  }
  return token || '';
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

    if (!response) {
      throw new Error("No response received from the server.");
    }

    const { message, data } = response;

    console.log("OTP Verification Successful:", message);
    console.log("Student Info:", data.student);
    console.log("Access Token:", data.accessToken);

    return {
    
      student: data.student,
      accessToken: data.accessToken,
    };
  } catch (error) {
    console.error("OTP verification failed:");
    throw new Error("OTP verification failed. Please try again.");
  }
};





// Logout Function
export const logout = (): void => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('refreshToken');
  console.log('🚪 Logged out');
};
