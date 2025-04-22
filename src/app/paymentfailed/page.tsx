"use client";
import { useEffect } from 'react';
import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import applicationSubmitted from "../../../public/images/applicationSubmitted.json";
import styles from "../paymentsuccess/paymentSuccess.module.scss";
import Link from "next/link";

export default function PaymentFailedPage() {
  useEffect(() => {
    const paymentFailedPage = document.getElementById('payment-failed-page');
    if (paymentFailedPage) {
      paymentFailedPage.style.display = 'block';
    }
  }, []);
  return (
    <>
      <div id={styles.paymentFailedPage}>
        <DynamicLottie animationData={applicationSubmitted} loop={false} className={styles.applicationSubmitted} />

        <div className={styles.paymentInfo}>
          <h1>Payment Failed! </h1>
          <p>Something went wrong! Please retry</p>
        </div>

        <Link href="/application/preview" className={styles.retryPayment}>Retry Payment</Link>
      </div>
    </>
  );
}