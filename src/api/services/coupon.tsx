import fetchClient from '../utils/fetchClient';

// get all coupons
export const getCoupon = async (
  token: string,
  institute_ids: number | number[]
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

    const response = await fetchClient(`/users/coupons?applyingInstituteIds=${institute_ids}`, requestOptions);
    return response;
  } catch (error) {
    console.error('Error getting coupons:', error);
    throw error;
  }
};

// apply coupon
export const applyCoupon = async (
  token: string,
  couponCode: string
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
        coupon_code: couponCode
      })
    };

    const response = await fetchClient(`/users/coupons/apply`, requestOptions);
    return response;
  } catch (error) {
    console.error('Error applying coupon:', error);
    throw error;
  }
};

// remove coupon
export const removeCoupon = async (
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
      }
    };

    const response = await fetchClient(`/users/coupons/remove`, requestOptions);
    return response;
  } catch (error) {
    console.error('Error removing coupon:', error);
    throw error;
  }
};