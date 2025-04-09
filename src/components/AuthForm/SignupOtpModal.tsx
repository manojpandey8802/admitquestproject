"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import style from "../AuthForm/signinUp.module.scss";
import LoginForm from "../AuthForm/LoginForm";
import OtpForm from "../AuthForm/OtpVerification";
import CompleteProfileModal from "../AuthForm/completeprofile";
import BackButton from "../BackButton/BackButton";
import { signup, verifyOtp, signin, resendOtp, completeProfile } from "@/api/services/auth";
import dynamic from "next/dynamic";
import animationSuccess from "../../../public/images/Success.json";
import { Errorcross } from "@/constants/images";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { getSession } from "next-auth/react"; // Import getSession
import { ProfileData } from "../../ types/type"; // or just "@/types" if you have index.ts


const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });

interface SignupOtpProps {
  isOpen: boolean;
  onClose: () => void;
  mobile: string;
  step?: number;
  Step?: React.Dispatch<React.SetStateAction<number>>;
}

interface ExtendedSession {
  accessToken?: string;
  expires: string;
}

export default function SignupOtpModal({
  isOpen,
  onClose,
  step: propStep,
  mobile: propMobile,
  Step,
}: SignupOtpProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [step, setStep] = useState(propStep || 1);
  const [mobile, setMobile] = useState<string>("");

  const [otp, setOtp] = useState(Array(4).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [timer, setTimer] = useState(60); 
  const [profileData, setProfileData] = useState<ProfileData>({
    fullName: '',
    email: '',
    selectedCourse: { id: 0 },
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResendDisabled, setIsResendDisabled] = useState(false);

  const handleCompleteProfile = useCallback(async () => {
    setLoading(true);

    try {
      const session = await getSession();
      const token = (session as ExtendedSession)?.accessToken || null;
      if (!token) {
        setError("Please sign in to continue");
        return;
      }

      const { fullName, email, selectedCourse } = profileData;

      if (!selectedCourse || !selectedCourse.id) {
        alert("Please select a valid course before submitting.");
        return;
      }

      const courseId = selectedCourse.id;

      const response = await completeProfile(fullName, email, courseId, token);

      if (response.success) {
        setVerified(true);
      } else {
        console.error("Profile update failed:", response.message);
        setError("Failed to complete profile. Please try again.");
      }
    } catch (err) {
      console.error("Something went wrong:", err);
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
      setIsSubmitting(false); // reset submission flag
    }
  }, [profileData]);

  useEffect(() => {
    if (isSubmitting) {
      handleCompleteProfile();
    }
  }, [isSubmitting, handleCompleteProfile]);

  // Sync props when they change
  useEffect(() => {
    if (propStep) setStep(propStep);
  }, [propStep]);

  useEffect(() => {
    if (propMobile) setMobile(propMobile);
  }, [propMobile]);

  // Handle route-based state
  useEffect(() => {
    const storedMobile = localStorage.getItem("user_mobile");

    if (pathname === "/verification") {
      if (!storedMobile) {
        router.push("/login");
      } else {
        setMobile(storedMobile);
        setStep(2);
      }
    } else if (pathname === "/completeprofile") {
      setStep(3);
    }

    if (step === 2 && pathname !== "/verification") {
      router.push("/verification");
    } else if (step === 3 && pathname !== "/completeprofile") {
      router.push("/completeprofile");
    }
  }, [step, pathname, router]);

  useEffect(() => {
    if (profileData.fullName && profileData.email && profileData.selectedCourse) {
      setVerified(true);
    }
  }, [profileData]); // Run when profileData updates
  

  // Handle mobile submit (signup or signin)
  const handleSubmit = async (e: React.FormEvent) => {
    console.log("Received from child:", profileData);


    e.preventDefault();
    if (loading || mobile.length !== 10) {
      return setError("Enter a valid 10-digit mobile number.");
    }

    setLoading(true);
    setError("");

    try {
      await signup({ mobile });
      localStorage.setItem("user_mobile", mobile);
      router.push("/verification");
    } catch (error: unknown) {
      if (error instanceof Error && error.message === "Mobile number already exists") {
        try {
          await signin({ mobile });
          localStorage.setItem("user_mobile", mobile);
          router.push("/verification");
        } catch {
          setError("Failed to sign in. Please try again.");
        }
      } else {
        setError("Failed to sign up.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP verification
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
  
    const storedMobile = localStorage.getItem("user_mobile") || mobile;
  
    if (!storedMobile) {
      return setError("Mobile number is required.");
    }
  
    if (otp.some((digit) => digit === "")) {
      return setError("Enter the complete OTP.");
    }
  
    setLoading(true);
    setError("");
  
    try {
      const response = await verifyOtp({ otp: otp.join(""), mobile: storedMobile });
      const token = response?.data?.accessToken;
  
      if (!token) throw new Error("Token not found");
  
      // Sign in with token
      const result = await signIn("credentials", {
        redirect: false,
        token,
        callbackUrl: "/completeprofile",
      });
  
      if (result?.ok) {
        const studentData = response?.data?.student;
  
        console.log("StudentData:", studentData);
  
        const emailMissing = !studentData?.email?.trim();
        const nameMissing = !studentData?.name?.trim();
        const courseMissing = !studentData?.course_id;
  
        // If any one of the fields is missing
        if (emailMissing || nameMissing || courseMissing) {
          setStep(3);
          Step?.(3);
        } else {
          setVerified(true);
        }
  
      } else {
        router.push("/");
        throw new Error("SignIn failed");
      }
  
    } catch (err) {
      console.error("OTP Verification failed", err);
      setError("Invalid OTP<br> Please retry with correct OTP");
    } finally {
      setLoading(false);
    }
  };
// Handle Resend verification
  const handleResendOtp = async () => {
    const storedMobile = localStorage.getItem("user_mobile") || "";

    if (!storedMobile) return setError("Mobile number is required.");


    try {
      await resendOtp({ mobile: storedMobile });  // Make the API call to resend OTP
      alert("OTP has been resent to your mobile number.");

      // Disable the resend button for 1 minute
      setIsResendDisabled(true);
      setTimer(60); // Reset timer to 60 seconds

      // Start a countdown to reset the button state
      const countdown = setInterval(() => {
        setTimer((prevTimer) => {
          if (prevTimer <= 1) {
            clearInterval(countdown);
            setIsResendDisabled(false); // Re-enable the resend button
          }
          return prevTimer - 1;
        });
      }, 1000);
    } catch (err) {
      console.error("Failed to resend OTP", err);
      setError("Failed to resend OTP. Please try again.");
    } finally {
      
    }
  };

  const handleBackClick = () => {
    if (step === 3) {
      router.push("/"); // Redirect to homepage
    } else {
      setStep(1);
      setOtp(Array(4).fill(""));
    }
  };

  if (!isOpen) return null;

  return (
    <div className={style.modalOverlay} onClick={onClose}>
      <div
        className={`${style.modalContent} ${isOpen ? style.active : ""} 
        ${pathname === "/login" ? style.loginmodal : ""} 
         ${pathname === "/completeprofile" ? style.loginmodal : ""} 
        ${pathname === "/verification" ? style.verificationmodal : ""}`}
        
        onClick={(e) => e.stopPropagation()}
      >
        <div className={style.topwrap}>
        {(step === 2 || step === 3) && !verified ? (
          <BackButton onClick={handleBackClick} />
        ) : null}
        </div>

        {verified ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column", 
              width: "100%",
              height: "100%",
              opacity: verified ? 1 : 0,
              transform: verified ? "scale(1)" : "scale(0.8)",
              transition: "opacity 0.5s ease-in-out, transform 0.5s ease-in-out",
            }}
          >
     
            <DynamicLottie animationData={animationSuccess} loop={false} />

            <p>Login Successful </p>
            <p>Time to Explore, {profileData?.fullName}</p>
          </div>
                 
        ) : (
          <>
            <div className={style.topHeader}>
              {step === 1 && (
                <>
                  <h3>Welcome Student!</h3>
                  <p>Your admission journey, made easy! New here? We&apos;ll create an account for you.</p>
                </>
              )}
              {step === 2 && (
                <>
                  <h3>OTP Verification</h3>
                  <p>Check your phone! Enter the OTP to continue your journey.</p>
                </>
              )}
              {step === 3 && (
                <>
                  <h3>Welcome! Let Personalize Your Experience</h3>
                  <p>Help us know you better to match you with the best college!</p>
                </>
              )}
            </div>

            
            <form className={style.form} onSubmit={step === 1 ? handleSubmit : step === 2 ? handleVerify : handleCompleteProfile}>
              <div className={style.inputWrapper}>
                {step === 1 && (
                  <LoginForm
                    handleSubmit={handleSubmit}
                    mobile={mobile}
                    setMobile={setMobile}
                    error={error}
                    setError={setError}
                  />
                )}

                {step === 2 && (
                  <>
                    <OtpForm mobile={mobile} otp={otp} setOtp={setOtp} />
                    {error && (
                      <div className={`${style.otpWarning} ${style.show}`}>
                        <Image src={Errorcross} alt="Error" className={style.warningIcon} />
                        <div className={style.warningText}>
                        <p dangerouslySetInnerHTML={{ __html: error }}></p>
                      
                        </div>
                      </div>
                    )}
                    <p className={style.resendOtp}>
                      Didn&apos;t receive code?{" "}
                      <span
                        onClick={handleResendOtp}
                        className={isResendDisabled ? style.disabled : style.resendButton}
                        style={{ cursor: isResendDisabled ? "not-allowed" : "pointer" }}
                      >
                        {isResendDisabled ? `Resend OTP in ${timer}s` : "Resend OTP"}
                      </span>
                    </p>
                  </>
                )}

                {step === 3 && (
                  <CompleteProfileModal
                    profileData={profileData}
                    setProfileData={setProfileData}
                    setIsSubmitting={setIsSubmitting}
                    error={error} // Pass error prop
                    setError={setError} // Pass setError prop
                    loading={loading}
                  />
                )}
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
