"use client";
import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import style from "../AuthForm/signinUp.module.scss";
import LoginForm from "../AuthForm/LoginForm";
import OtpForm from "../AuthForm/OtpVerification";
import BackButton from "../BackButton/BackButton";
import { signup, verifyOtp, signin } from "@/api/services/auth";
import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import animationSuccess from "../../../public/images/Success.json"
import horizontalLogo from "../../public/icons/horizontalLogo.svg"
import { Errorcross } from "@/constants/images";
import Image from "next/image";
import Cookies from "js-cookie";



interface SignupOtpProps {
  isOpen: boolean;
  onClose: () => void;
  mobile: string; //  Now optional

}

export default function SignupOtpModal({ isOpen, onClose,   }: SignupOtpProps) {
  if (!isOpen) return null;

  const router = useRouter();
  const pathname = usePathname();
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(Array(4).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false); // Track success
  const [showWarning, setShowWarning] = useState(false);





  useEffect(() => {
    const storedMobile = localStorage.getItem("user_mobile");
    if (pathname === "/verification") {
      if (!storedMobile) {
        router.push("/login"); // Redirect if no mobile is found
      } else {
        setMobile(storedMobile);
        setStep(2);
      }
    }
  }, [pathname, router]);
  
  

  const resetForm = () => {
    setMobile("");
    setOtp(Array(4).fill(""));
    setStep(1);
    setError("");
    localStorage.removeItem("user_mobile"); // Clear localStorage on reset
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
      localStorage.setItem("user_mobile", mobile); //  Save to localStorage
      router.push("/verification");
    } catch (error: any) {
      if (error.message === "Mobile number already exists") {
        try {
          await signin({ mobile });
          localStorage.setItem("user_mobile", mobile); //  Save to localStorage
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
      console.log("responseData", response);
    
      if (response?.data?.accessToken) {
        setVerified(true);
        Cookies.set("accessToken", response.data.accessToken, {
          secure: true,
          sameSite: "strict",
        });
    
        if (response?.data?.student?.is_email_verified === false) {
          setStep(3); 
        }
      }
    } catch (error: any) {
      setError("Invalid OTP");
    }
  };



return (
  <div className={style.modalOverlay} onClick={() => { onClose(); }}>
    <div 
      className={`${style.modalContent} ${isOpen ? style.active : ""} 
      ${pathname === "/login" ? style.loginmodal : ""} 
      ${pathname === "/verification" ? style.verificationmodal : ""}`}  
      onClick={(e) => e.stopPropagation()}
    >
      <div className={style.topwrap}>
        {step === 2 && !verified && <BackButton onClick={() => { 
            setStep(1); 
            setOtp(Array(4).fill("")); 
        }} />}
      </div>

      {/* Conditional Lottie Animation on Successful Verification */}
      {verified ? (
        <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      height: "100%",
      opacity: verified ? 1 : 0,
      transform: verified ? "scale(1)" : "scale(0.8)",
      transition: "opacity 0.5s ease-in-out, transform 0.5s ease-in-out",}}>
        <DynamicLottie  animationData={animationSuccess} loop={false} />
        </div>
      ) : (
        <>
          <div className={style.topHeader}>
            {step === 1 && (
              <>
                <h3>Welcome Student!</h3>
                <p>Your admission journey, made easy! New here? We’ll create an account for you.</p>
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
                <h3>Welcome! Let's Personalize Your Experience</h3>
                <p>Help us know you better to match you with the best college!</p>
              </>

            )}
          
          </div>

          <form className={style.form} onSubmit={step === 1 ? handleSubmit : handleVerify}>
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
                          <p>{error}</p>
                          <p>Please retry with correct OTP</p>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {step === 3 && (
                  <div className="result">
                    <h3>Complete Your Profile</h3>
                    {/* your complete profile component or form here */}
                  </div>
                )}
              </div>

          </form>

        </>
      )}
    </div>
  </div>
);

}
