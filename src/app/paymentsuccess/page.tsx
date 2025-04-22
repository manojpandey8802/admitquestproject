"use client";
import { useEffect } from 'react';
import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import applicationSubmitted from "../../../public/images/applicationSubmitted.json";
import styles from "./paymentSuccess.module.scss";
import Link from "next/link";
import { useSearchParams } from 'next/navigation';

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const orderNo = searchParams?.get('order_no');

  useEffect(() => {
    const paymentSuccessPage = document.getElementById('payment-success-page');
    if (paymentSuccessPage) {
      paymentSuccessPage.style.display = 'block';
    }
  }, []);
  return (
    <>
      <div id={styles.paymentSuccessPage}>
        <DynamicLottie animationData={applicationSubmitted} loop={false} className={styles.applicationSubmitted} />

        <div className={styles.paymentInfo}>
          <h1>Application submitted! </h1>
          <p>Your application ({orderNo}) has been received. Stay ready—your dream college awaits!</p>
        </div>

        <Link href="/profile" className={styles.viewApplication}>View my application</Link>

        <Link href="/" className={styles.backHome}>Back Home</Link>
      </div>
    </>
  );
}