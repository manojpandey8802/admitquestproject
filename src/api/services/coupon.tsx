import fetchClient from '../utils/fetchClient';

export const getCoupon = async (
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

    const response = await fetchClient('/users/coupons', requestOptions);
    return response;
  } catch (error) {
    console.error('Error getting coupons:', error);
    throw error;
  }
};