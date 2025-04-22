import fetchClient from '../utils/fetchClient';

export const createOrder = async (
    amount: number,
    currency: string,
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
        amount,
        currency
      })
    };

    const response = await fetchClient('/users/payment/create-order', requestOptions);
    return response;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};



export const verifyPayment = async (
    razorpay_payment_id: string,
    razorpay_order_id: string,
    razorpay_signature: string,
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
        razorpay_payment_id,
        razorpay_order_id,
        razorpay_signature
      })
    };

    const response = await fetchClient('/users/payment/verify', requestOptions);
    return response;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};