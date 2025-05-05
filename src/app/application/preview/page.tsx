"use client";
import { useState, useCallback } from 'react';
import { useApplications } from "@/hooks/useApplications";
import { useSession } from "next-auth/react";
import BackButton from "@/components/BackButton/BackButton";
import styles from "../applicationCart.module.scss";
import Summary from "../components/summary/Summary";
import { createOrder as createOrderService, verifyPayment } from '@/api/services/payment';
import RazorpayScript from '@/components/RazorpayScript';
import EditProfileForm from '@/components/AuthForm/EditProfileForm';
import { useUser } from "@/context/UserContext";
import { completeProfile } from "@/api/services/auth";
import { useCourse } from "@/context/CourseContext";
import CollegeLogo from '@/components/LogoErrorHandle';
interface RazorpayResponse {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  }
  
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
        order_no: string;
      };
      student_details: {
        name: string;
        email: string;
        mobile: string;
      };
    };
  }
  
  enum PaymentStatus {
    PENDING = "1",
    SUCCESS = "2",
    FAILED = "3",
    REFUNDED = "4"
  }
  

  export default function PreviewApplication() {
    const { user } = useUser();
    const { selectedCourse} = useCourse();
    const [loading, setLoading] = useState(false);
    const { data: session } = useSession();
    const token = session?.accessToken || "";
    const { applicationsData } = useApplications(token);
    const [isModalOpen, setIsModalOpen] = useState(true);
    const [,setIsSubmitting] = useState(false);
    const [ , setError] = useState('');
    const [fullName, setFullName] = useState<string>(user?.name ?? '');
    const [email, setEmail] = useState<string>(user?.email ?? '');
    const [courseId, setCourseId] = useState<number>(user?.course_id ?? selectedCourse?.id ?? 0);
 


    const [errors] = useState<{
        fullName?: string;
        email?: string;
        course?: string;
    }>({});

    const handleInputChange = (type: string, value: string) => {
        if (type === 'fullName') setFullName(value);
        if (type === 'email') setEmail(value);
    };

    const handleValidationErrors = (errors: { fullName?: string; email?: string; course?: string }) => {
        console.log("Received errors from child:", errors);
        
        if (errors.fullName) {
            alert("Full Name error: " + errors.fullName);
        }
    };

 

 
    const handleCloseModal = useCallback(() => {
        setIsModalOpen(false);
    }, []);

    const handleCreateOrder = async () => {
        try {
            setLoading(true);
            const amount = applicationsData?.cart.final_amount || 0;
            const response = await createOrderService(amount, 'INR', token);
            const data: OrderResponse = response;

            return data;
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyPayment = async (razorpayPaymentId: string, razorpayOrderId: string, razorpaySignature: string) => {
        try {
            const response = await verifyPayment(razorpayPaymentId, razorpayOrderId, razorpaySignature, token);
            // Store order number in localStorage
            localStorage.setItem('lastSuccessfulOrderNo', response.data.order_no);
            
            switch (response.data.status) {
                case PaymentStatus.SUCCESS:
                    window.location.href = '/paymentsuccess';
                    break;
                case PaymentStatus.PENDING:
                    window.location.href = '/paymentpending';
                    break;
                case PaymentStatus.REFUNDED:
                    window.location.href = '/paymentrefunded';
                    break;
                case PaymentStatus.FAILED:
                default:
                    window.location.href = '/paymentfailed';
                    break;
            }
        } catch (error) {
            console.error('Error verifying payment:', error);
            window.location.href = '/paymentfailed';
        }
    };

    const handleSubmit = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        setIsSubmitting(true);


        // Check form validation before proceeding


        try {
            if (!token) {
                setError("Please sign in to continue.");
                setIsSubmitting(false);
                return;
            }

            const response = await completeProfile(fullName, email, courseId, token);
            if (response.success) {
                handlePayment()
             
            } else {
                setError(response.message || "Profile update failed.");
            }
        } catch (err) {
            console.log("error", err)
            setError("An unexpected error occurred.");
            setIsSubmitting(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handlePayment = async () => {
        try {
            const amount = applicationsData?.cart.final_amount || 0;
            // If amount is 0, create order and redirect to success page
            if (amount === 0) {
                const response = await handleCreateOrder();
                const orderId = response.data.order.order_no;
                localStorage.setItem('lastSuccessfulOrderNo', orderId);
                window.location.href = '/paymentsuccess';
                return;
            }

            const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY;
            if (!razorpayKey) {
                throw new Error('Razorpay key is not configured');
            }

            const response = await handleCreateOrder();
            const order = response.data.order;
            const user = response.data.student_details;
            
            const options = {
                key: razorpayKey,
                amount: order.amount,
                currency: order.currency,
                name: 'AdmitQuest',
                description: 'Test Payment',
                order_id: order.id,
                receipt: order.receipt,
                handler: function (response: RazorpayResponse) {
                    console.log("Raw Razorpay Payment Response:", response);

                    const razorpayPaymentId = response.razorpay_payment_id;
                    const razorpayOrderId = order.id;
                    const razorpaySignature = response.razorpay_signature;

                    if (!razorpayPaymentId || !razorpayOrderId || !razorpaySignature) {
                        console.error('Missing required fields in Razorpay response');
                        alert('Payment verification failed: Missing required fields');
                        return;
                    }

                    handleVerifyPayment(
                        razorpayPaymentId,
                        razorpayOrderId,
                        razorpaySignature
                    );
                },
                prefill: {
                    name: user.name,
                    email: user.email,
                    contact: user.mobile,
                },
                theme: {
                    color: '#FB283D'
                }
            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();
        } catch (error) {
            console.error('Error initiating payment:', error);
        }
    };

    return (
        <>
            <RazorpayScript />
            <div className={styles.topHeader}>
                <div className={styles.applicationCartHeader}>
                    <BackButton />
                    <span>Preview</span>
                </div>
            </div>

            <div className={styles.scrollableContainer}>
                <EditProfileForm
                    onInputChange={handleInputChange}
                    profileData={{
                        fullName: fullName,
                        email: email,
                        selectedCourse: { id: 1 },
                    }}
                    setProfileData={(data) => {
                        setFullName(data.fullName);
                        setEmail(data.email);
                        setCourseId(data.selectedCourse?.id || 1);
                    }}
                    setIsSubmitting={(isSubmitting) => console.log("Submitting:", isSubmitting)}
                    error={errors}
                    setError={(error) => console.error("Form error:", error)}
                    loading={false}
                    onClose={handleCloseModal}
                    isOpen={isModalOpen}
                    preview={true}
                    onValidationError={handleValidationErrors}
                />

                {Object.values(errors).map((err, index) => (
                    err && <div key={index} className={styles.errorMessage}>{err}</div>
                ))}

        
                <div id={styles.previewApplication}>
                    <p className={styles.previewApplicationHeader}>Applying in</p>

                    <div className={styles.previewApplicationBody}>
                        {applicationsData?.applications.map((application) => (
                            <div className={styles.previewApplicationDiv} key={application.id}>
                                <CollegeLogo
                                logo={application.institute.logo}
                                name={application.institute.display_name}
                                width={32}
                                height={32}
                                />
                                <p>{application.institute.display_name}</p>
                                <div className={styles.courseName}>
                                {application.institutePrograms.map((program) =>
                                <span key={program.id}> {program.institute_course_name}</span>
                                )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                {applicationsData && <Summary applicationsData={applicationsData} />}

                <div className={styles.paymentButton}>
                <button 
          onClick={handleSubmit}
          disabled={loading}
          className={styles.payButton}
        >
          {loading ? 'Processing...' : `To pay ₹${applicationsData?.cart.final_amount}`}
        </button>

                </div>
            </div>
        </>
    );
}