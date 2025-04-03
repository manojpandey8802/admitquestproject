"use client";
import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import style from "../AuthForm/signinUp.module.scss";
import LoginForm from "../AuthForm/LoginForm";
import OtpForm from "../AuthForm/OtpVerification";
import BackButton from "../BackButton/BackButton";
import { signup, verifyOtp, signin } from "@/api/services/auth";

interface SignupOtpProps {
  isOpen: boolean;
  onClose: () => void;
  mobile: string; // Pass mobile as a prop


}

export default function SignupOtpModal({ isOpen, onClose }: SignupOtpProps) {
  if (!isOpen) return null;

  const router = useRouter();
  const pathname = usePathname();
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(Array(4).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedMobile = localStorage.getItem("user_mobile");
    if (storedMobile) {
      setMobile(storedMobile); // Restore from localStorage
    }
  
    if (pathname === "/verification") {
      setStep(2);
    }
  }, [pathname]);
  

  const resetForm = () => {
    setMobile("");
    setOtp(Array(4).fill(""));
    setStep(1);
    setError("");
    localStorage.removeItem("user_mobile"); // ✅ Clear localStorage on reset
  };
  

  const handleMobileChange = (value: string) => {
    setMobile(value);
    localStorage.setItem("user_mobile", value); // Store mobile number
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || mobile.length !== 10) return setError("Enter a valid 10-digit mobile number.");
    
    setLoading(true);
    setError("");
  
    try {
      await signup({ mobile });
      localStorage.setItem("user_mobile", mobile); // ✅ Save to localStorage
      router.push("/verification");
    } catch (error: any) {
      if (error.message === "Mobile number already exists") {
        try {
          await signin({ mobile });
          localStorage.setItem("user_mobile", mobile); // ✅ Save to localStorage
          router.push("/verification");
        } catch {
          setError("Failed to sign in. Please try again.");
        }
      } else {
        setError(error.message || "Failed to sign up.");
      }
    } finally {
      setLoading(false);
    }
  };
  

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const storedMobile = localStorage.getItem("user_mobile") || mobile;
  
    if (!storedMobile) return setError("Mobile number is required.");
    if (otp.some((digit) => digit === "")) return setError("Enter the complete OTP.");
  
    setLoading(true);
    setError("");
  
    try {
      const response = await verifyOtp({ otp: otp.join(""), mobile: storedMobile });
      console.log('responsedatttt', response)
      if (response) {
        localStorage.removeItem("user_mobile"); // ✅ Clear after successful verification
      
      } else {
        setError(response || "Invalid OTP. Try again.");
      }
    } catch (error: any) {
      setError(error.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };
  
  
  
  return (
    <div className={style.modalOverlay} onClick={() => { onClose(); handleReset(); }}>
         <div 
            className={`${style.modalContent} ${isOpen ? style.active : ""} 
            ${pathname === "/login" ? style.loginmodal : ""} 
            ${pathname === "/verification" ? style.verificationmodal : ""}`}  
            onClick={(e) => e.stopPropagation()}
          >
        <div className={style.topwrap}>{step === 2 && <BackButton onClick={() => { 
            setStep(1); 
            setOtp(Array(4).fill("")); 
            }} />}
        </div>
        <div className={style.topHeader}>
          {step === 1 ? (
            <>
              <h3>Welcome Student!</h3>
              <p>Your admission journey, made easy! New here? We’ll create an account for you.</p>
            </>
          ) : (
            <>
              <h3>OTP Verification</h3>
              <p>Check your phone! Enter the OTP to continue your journey.</p>
            </>
          )}
        </div>

        <form className={style.form} onSubmit={step === 1 ? handleSubmit : handleVerify}>
          <div className={style.inputWrapper}>
            {step === 1 ? (
              <LoginForm
              handleSubmit={handleSubmit}
              mobile={mobile} setMobile={setMobile}
              error={error}
              setError={setError}
            />
            ) : (
              <OtpForm mobile={mobile} otp={otp} setOtp={setOtp} />
            )}

   
            
          </div>
        </form>
      </div>
    </div>
  );
}
