const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const fetchClient = async (url: string, options: RequestInit = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}), // Don't override existing headers
  };

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    // Try to parse the error as JSON; fallback to plain text if parsing fails
    let errorMessage = "Something went wrong";
    try {
      const contentType = response.headers.get("Content-Type");
      if (contentType && contentType.includes("application/json")) {
        const errorData = await response.json();
        errorMessage = errorData.error || JSON.stringify(errorData);
      } else {
        errorMessage = await response.text();
      }
    } catch (err) {
      console.error("Error parsing response:", err);
    }

    console.error("Error response:", errorMessage);
    throw new Error(errorMessage);
  }

  return response.json();
};

export default fetchClient;

