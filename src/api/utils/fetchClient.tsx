const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const fetchClient = async (url: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('authToken');
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${url}`, { ...options, headers });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Error response:', errorText);
    console.error('Response status:', response.status);
    console.error('Request URL:', url);
    throw new Error(errorText || 'Something went wrong');
  }

  return response.json();
};

export default fetchClient;