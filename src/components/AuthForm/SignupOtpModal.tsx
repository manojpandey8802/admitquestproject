"use client";
import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import style from "../AuthForm/signinUp.module.scss";
import LoginForm from "../AuthForm/LoginForm";
import OtpForm from "../AuthForm/OtpVerification";
import BackButton from "../BackButton/BackButton";
import { signup } from "@/api/services/auth";

interface SignupOtpProps {
  isOpen: boolean;
  onClose: () => void;

}

export default function SignupOtpModal({ isOpen, onClose}: SignupOtpProps) {
  if (!isOpen) return null;

  const router = useRouter();
  const pathname = usePathname();
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(Array(4).fill(""));
  const [isLoginPage, setIsLoginPage] = useState(false);
  const [isVerificationPage, setIsVerificationPage] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = React.useState(false); // ✅ Prevent multiple clicks



  const handleReset = () => {
    setMobile("");
    setOtp(Array(4).fill(""));
    setStep(1); // Reset to step 1
    setError("");   
  };


  useEffect(() => {
    setIsLoginPage(pathname === "/login");
    setIsVerificationPage(pathname === "/verification");

    if (pathname === "/verification") {
      setStep(2);
    }
  }, [pathname]);

  // const handleSubmit = (e: React.FormEvent) => {
  //   alert("hello")
  //   e.preventDefault();
  //   if (step === 1) {
  //     if (mobile.length === 0) {
  //       setError("Enter your contact number");
  //       return;
  //     } else if (mobile.length < 10) {
  //       setError("Please enter a valid 10-digit mobile number.");
  //       return;
  //     }
    
  //     setError(""); 
  //     setStep(2);
  //   }    
  //   e.preventDefault();
  //   if (step === 1 && mobile.length === 10) {
  //     setStep(2);
  //   } else if (step === 2 && !otp.includes("")) {
  //     onClose(); 
  //     handleReset(); 
  //     router.push("/"); 
  //   }
  // };



  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault(); // ✅ Prevent default form submission
  
  //   if (loading) return; // ✅ Prevent duplicate API calls
  
  //   if (mobile.length === 0) {
  //     setError("Enter your contact number");
  //     return;
  //   } else if (mobile.length < 10) {
  //     setError("Please enter a valid 10-digit mobile number.");
  //     return;
  //   }
  
  //   setError(""); // ✅ Clear any previous errors
  //   setLoading(true); // ✅ Set loading state to prevent duplicate calls
  
  //   try {
  //     const response = await signup({ mobile });
  //     console.log("Signup successful:", response);
  //     setStep(2); // ✅ Move to OTP step
  //   } catch (error) {
  //     console.error("API Error:", error);
  //     setError("Failed to connect to the server. Check your network.");
  //   } finally {
  //     setLoading(false); // ✅ Reset loading state
  //   }
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (loading) return; // ✅ Prevent multiple clicks
    setLoading(true);
  
    if (step === 1) {
      if (!mobile || mobile.length !== 10) {
        if (error !== "Please enter a valid 10-digit mobile number.") {
          setError("Please enter a valid 10-digit mobile number."); // ✅ Set error only if different
        }
        setLoading(false);
        return;
      } else {
        if (error) setError(""); // ✅ Clear previous error
      }
  
      try {
        const response = await signup({ mobile });
        if (response) {
          setStep(2);
        }
      } catch (err) {
        if (error !== "Something went wrong. Please try again.") {
          setError("Something went wrong. Please try again."); // ✅ Set error only if different
        }
      }
    } else {
      if (otp.includes("")) {
        if (error !== "Please enter the complete OTP.") {
          setError("Please enter the complete OTP."); // ✅ Set error only if different
        }
        setLoading(false);
        return;
      } else {
        if (error) setError(""); // ✅ Clear previous error
      }
  
      try {
        const otpString = otp.join("");
        const response = await verifyOTPAPI(mobile, otpString);
        if (response.success) {
          alert("OTP Verified! 🎉");
        } else {
          if (error !== response.message) {
            setError(response.message || "Invalid OTP"); // ✅ Set error only if different
          }
        }
      } catch (err) {
        if (error !== "Something went wrong. Please try again.") {
          setError("Something went wrong. Please try again."); // ✅ Set error only if different
        }
      }
    }
  
    setLoading(false);
  };
  
  
  
  
  return (
    <div className={style.modalOverlay} onClick={() => { onClose(); handleReset(); }}>
          <div 
            className={`${style.modalContent} ${isOpen ? style.active : ""} ${isLoginPage ? style.loginmodal : ""}`} 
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

        <form className={style.form} onSubmit={handleSubmit}>
          <div className={style.inputWrapper}>
            {step === 1 ? (
             <LoginForm handleSubmit={handleSubmit} mobile={mobile} setMobile={setMobile} error={error} setError={setError} />
            ) : (
              <OtpForm otp={otp} setOtp={setOtp} />
            )}

          <button
              type="submit"
              className={style.submitButton}
              onClick={handleSubmit}
              disabled={loading || (step === 2 && otp.includes(""))}
            >
              {loading ? "Processing..." : step === 1 ? "Continue" : "Verify OTP"}
          </button>
            
          </div>
        </form>
      </div>
    </div>
  );
}
