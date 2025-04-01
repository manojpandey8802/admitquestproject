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
      headers: { "Content-Type": "application/json" }, // ✅ Add headers
      body: JSON.stringify({ mobile }), // ✅ Send only mobile
    });

    if (response.token && response.refreshToken) {
      saveTokens(response.token, response.refreshToken); // ✅ Save only if tokens exist
    }

    return response;
  } catch (error) {
    console.error("Signup failed:", error);
    throw error;
  }
};

// Signin Function
export const signin = async ({ mobile }: SigninPayload): Promise<AuthResponse> => {
  try {
    const response = await fetchClient('/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ mobile }),
    });
    saveTokens(response.token, response.refreshToken);
    return response;
  } catch (error) {
    console.error('Signin failed:', error);
    throw error;
  }
};

// Logout Function
export const logout = (): void => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('refreshToken');
  console.log('🚪 Logged out');
};
