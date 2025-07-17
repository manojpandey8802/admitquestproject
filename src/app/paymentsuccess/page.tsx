"use client";
import { useEffect, useState } from 'react';
import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import applicationSubmitted from "../../../public/images/applicationSubmitted.json";
import styles from "./paymentSuccess.module.scss";
import Link from "next/link";

export default function PaymentSuccessPage() {
  const [orderNo, setOrderNo] = useState<string | null>(null);

  useEffect(() => {
    const paymentSuccessPage = document.getElementById('payment-success-page');
    if (paymentSuccessPage) {
      paymentSuccessPage.style.display = 'block';
    }

    // Get order number from localStorage
    const storedOrderNo = localStorage.getItem('lastSuccessfulOrderNo');
    if (storedOrderNo) {
      setOrderNo(storedOrderNo);
      // Clear the stored order number after retrieving it
      localStorage.removeItem('lastSuccessfulOrderNo');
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

        <Link href="/post-submission-form" className={styles.viewApplication}>Upload Documents</Link>

        <Link href="/" className={styles.backHome}>Back Home</Link>
      </div>
    </>
  );
}