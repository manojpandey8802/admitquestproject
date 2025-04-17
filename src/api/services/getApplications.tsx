import fetchClient from '../utils/fetchClient';

export const getApplications = async (
  token: string
) => {
  try {
    if (!token) {
      throw new Error('No authentication token provided');
    }

    const requestOptions = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `${token}`
      },
    };

    const response = await fetchClient('/users/applications', requestOptions);
    return response;
  } catch (error) {
    console.error('Error getting applications:', error);
    throw error;
  }
};