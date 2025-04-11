const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const fetchClient = async (url: string, options: RequestInit = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get("Content-Type");
  const isJson = contentType?.includes("application/json");

  let responseData: any;
  try {
    responseData = isJson ? await response.json() : await response.text();
  } catch (err) {
    console.error("Error parsing response:", err);
    throw new Error("Failed to parse response");
  }

  if (!response.ok) {
    const errorMessage =
      typeof responseData === "string"
        ? responseData
        : responseData?.error || JSON.stringify(responseData);

    console.error("Error response:", errorMessage);
    throw new Error(errorMessage);
  }

  return responseData;
};

export default fetchClient;
