const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const fetchClient = async (url: string, options: RequestInit = {}) => {
  // If body is FormData, skip setting Content-Type manually
  const isFormData = options.body instanceof FormData;

  const headers: HeadersInit = {
    ...(options.headers || {}),
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }), // only if not FormData
  };

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = "Something went wrong";
    try {
      const contentType = response.headers.get("Content-Type");
      if (contentType?.includes("application/json")) {
        const errorData = await response.json();
        errorMessage = errorData?.message || errorData?.error || JSON.stringify(errorData);
      } else {
        errorMessage = await response.text();
      }
    } catch {
      // Error handling without using 'err'
      errorMessage = "An unexpected error occurred while processing the response.";
    }
    throw new Error(errorMessage);
  }

  // If response has no content (e.g., 204 No Content), don't call response.json()
  // if (response.status === 204) return ;

  return response.json();
};

export default fetchClient;
