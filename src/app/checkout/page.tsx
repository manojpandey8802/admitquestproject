'use client';

import { useState } from 'react';
import RazorpayScript from '@/components/RazorpayScript';

interface OrderResponse {
  message: string;
  data: {
    success: boolean;
    order: {
      id: string;
      amount: number;
      amount_due: number;
      amount_paid: number;
      currency: string;
      receipt: string;
      status: string;
    };
  };
}

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const token = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjI3LCJpYXQiOjE3NDUyMTg0MDAsImV4cCI6MTc0NTM5MTIwMH0.j89mSFMsuYWEB-G-aSA2F2O9z9bWVTxQGwWR3HUtnE4';

  const createOrder = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8100/api/users/payment/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        },
        body: JSON.stringify({
          amount: 1000, // Amount in paise (₹10.00)
          currency: 'INR',
        }),
      });

      const data: OrderResponse = await response.json();
      setOrderId(data.data.order.id);
      return data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const verifyPayment = async (razorpayPaymentId: string, razorpayOrderId: string, razorpaySignature: string) => {
    try {
      console.log('Verification Data:', {
        razorpay_payment_id: razorpayPaymentId,
        razorpay_order_id: razorpayOrderId,
        razorpay_signature: razorpaySignature
      });
      
      const response = await fetch('http://localhost:8100/api/users/payment/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        },
        body: JSON.stringify({
          razorpay_payment_id: razorpayPaymentId,
          razorpay_order_id: razorpayOrderId,
          razorpay_signature: razorpaySignature,
        }),
      }); 

      const data = await response.json();
      if (data.success) {
        alert('Payment successful!');
      } else {
        alert('Payment verification failed');
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      alert('Error verifying payment');
    }
  };

  const handlePayment = async () => {
    try {
      const data = await createOrder();
      console.log("data ", data);
      const order = data.data.order;
      console.log("order ", order);
      
      const options = {
        key: 'rzp_test_HCowHpBITmL8xh',
        amount: order.amount,
        currency: order.currency,
        name: 'AdmitQuest',
        description: 'Test Payment',
        order_id: order.id,
        receipt: order.receipt,
        handler: function (response: any) {
          console.log('Raw Razorpay Response:', response);
          
          // Extract the required fields from the response
          const razorpayPaymentId = response.razorpay_payment_id;
          const razorpayOrderId = order.id; // Use the order ID directly
          const razorpaySignature = response.razorpay_signature;

          console.log('Processed Response:', {
            razorpayPaymentId,
            razorpayOrderId,
            razorpaySignature
          });

          if (!razorpayPaymentId || !razorpayOrderId || !razorpaySignature) {
            console.error('Missing required fields in Razorpay response');
            alert('Payment verification failed: Missing required fields');
            return;
          }

          verifyPayment(
            razorpayPaymentId,
            razorpayOrderId,
            razorpaySignature
          );
        },
        prefill: {
          name: 'Test User',
          email: 'test@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#3399cc'
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Error initiating payment:', error);
      alert('Error initiating payment');
    }
  };

  return (
    <>
      <RazorpayScript />
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md w-96">
          <h1 className="text-2xl font-bold mb-6 text-center">Checkout</h1>
          
          <div className="space-y-4">
            <div className="border p-4 rounded">
              <h2 className="font-semibold mb-2">Order Summary</h2>
              <p>Amount: ₹10.00</p>
              <p>Description: Test Payment</p>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:bg-blue-300"
            >
              {loading ? 'Processing...' : 'Pay Now'}
            </button>

            {orderId && (
              <p className="text-sm text-gray-600 mt-2">
                Order ID: {orderId}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
} 