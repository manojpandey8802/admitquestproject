import fetchClient from '../utils/fetchClient';

export const removeApplication = async (
    application_id: number, 
    token: string
) => {
  try {
    if (!token) {
      throw new Error('No authentication token provided');
    }

    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `${token}`
      },
      body: JSON.stringify({
        application_id,
      })
    };

    const response = await fetchClient('/users/applications/remove', requestOptions);
    return response;
  } catch (error) {
    console.error('Error removing application:', error);
    throw error;
  }
};