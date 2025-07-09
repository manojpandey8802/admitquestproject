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
import Link from "next/link";
import ClientRouteTracker from "../../app/ClientRouteTracker"
import { createCart } from "@/api/services/createCart";
import { useUser } from "@/context/UserContext";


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
  const {fetchUser } = useUser();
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
  const redirectUrl = localStorage.getItem("redirectAfterProfile") || "/";


  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError('');
      }, 5000); // 5 seconds
  
      return () => clearTimeout(timer); // clear on cleanup
    }
  }, [error]);
  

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
        return;
      }
  
      const courseId = selectedCourse.id;
  
      const response = await completeProfile(fullName, email, courseId, token);
  
      if (response.success) {
        setVerified(true); // show animation
        localStorage.removeItem("user_mobile");
        await fetchUser();
        setTimeout(() => {
          router.push(redirectUrl)
        }, 3000);
      } else {
        setError("Failed to complete profile. Please try again.");
      }
    } catch (err: unknown) {
      console.log(err);
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
      setIsSubmitting(false); // reset submission flag
    }
  }, [profileData, router, redirectUrl, fetchUser ]); // Removed redirectUrl from dependencies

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
    const getCookie = (name: string): string | null => {
      const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
      return match ? decodeURIComponent(match[2]) : null;
    };
    const deleteCookie = (name: string) => {
      document.cookie = `${name}=; Max-Age=0; path=/;`;
    };


  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();
    if (loading || mobile.length !== 10) {
      return setError("Enter a valid 10-digit mobile number.");
    }

    setLoading(true);
    setError("");
    const lead_utm_source = getCookie("lead_utm_source");
    const lead_utm_medium = getCookie("lead_utm_medium");
    const lead_utm_campaign = getCookie("lead_utm_campaign");

    try {
      await signup({ mobile, lead_utm_source, lead_utm_medium, lead_utm_campaign, });
      localStorage.setItem("user_mobile", mobile);
      deleteCookie("lead_utm_source");
      deleteCookie("lead_utm_medium");
      deleteCookie("lead_utm_campaign");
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
    // Step 1: Verify OTP
    const response = await verifyOtp({
      otp: otp.join(""),
      mobile: storedMobile,
    });

    const token = response?.data?.accessToken;
    if (!token) throw new Error("Token not found");

    // Step 2: Sign In using NextAuth
    const result = await signIn("credentials", {
      redirect: false,
      token,
      mobile: storedMobile,
    });

    if (!result?.ok) throw new Error("SignIn failed");

    // Step 3: Get Session (user info will be in session if populated in NextAuth callbacks)
    const session = await getSession();
    const accessToken = session?.accessToken;
    

    if (!accessToken) throw new Error("Access token not found in session");

    const name = session?.user?.name?.trim() || "";
    const emailMissing = !session?.user?.email?.trim();
    const nameMissing = !session?.user?.name?.trim();

    setProfileData((prev) => ({
      ...prev,
      fullName: name,
    }));

    // Step 4: Create Cart
    const programSelectionData = JSON.parse(
      localStorage.getItem("programSelectionData") || "{}"
    );
    const instituteCourseSummaryId = programSelectionData.instituteCourseSummaryId;
    const selectedPrograms = programSelectionData.selectedProgramIds || [];

    if (instituteCourseSummaryId && selectedPrograms.length > 0) {
      try {
        const cartResponse = await createCart(
          Number(instituteCourseSummaryId),
          selectedPrograms,
          accessToken
        );
        console.log("Cart created:", cartResponse);
      } catch (cartErr) {
        console.error("Cart creation failed:", cartErr);
      }
    }

    // Step 5: Profile completeness check
    if (emailMissing || nameMissing) {
      setStep(3);
      Step?.(3);

    } else {
    
      setVerified(true);
      setTimeout(() => {
        router.push(redirectUrl);
      }, 3000);
    }
  } catch (err) {
    console.log(err);
    setError("Invalid OTP<br> Please retry with correct OTP");
  } finally {
    setLoading(false);
  }
};

  
// Handle Resend verification
  const handleResendOtp = async () => {
    if (isResendDisabled) {
      setError(`Please wait ${timer} seconds before requesting a new OTP`);
      return; // Prevent API call if button is disabled
    }

    const storedMobile = localStorage.getItem("user_mobile") || "";
    if (!storedMobile) {
      setError("Mobile number is required.");
      return;
    }

    try {
      await resendOtp({ mobile: storedMobile });
      setOtp(["", "", "", ""]);

      setIsResendDisabled(true);
      setTimer(60); // Start countdown

      const countdown = setInterval(() => {
        setTimer((prevTimer) => {
          if (prevTimer <= 1) {
            clearInterval(countdown);
            setIsResendDisabled(false); // Enable after 60s
            return 0;
          }
          return prevTimer - 1;
        });
      }, 1000);

      setError(""); // Clear any previous error
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message); // Display the error message from the API
      } else {
        setError("An unexpected error occurred."); // Handle non-Error types
      }
    }
  };


  const handleBackClick = () => {
    if (step === 3) {
      router.push(redirectUrl); // Redirect to homepage
    } else if (step === 2) {
      setMobile("");  
      setError("");  
      router.push("/login");
    } else {
      setStep(1);
    }
  };

  if (!isOpen) return null;
  
  return (
    <>
  
    <div className={style.modalOverlay} onClick={onClose}>
      <div
        className={`${style.modalContent} ${isOpen ? style.active : ""} 
        ${pathname === "/login" ? style.loginmodal : ""} 
         ${pathname === "/completeprofile" ? style.loginmodal : ""} 
        ${pathname === "/verification" ? style.verificationmodal : ""}`}
        
        onClick={(e) => e.stopPropagation()}
      >
      {step === 1 ? <div className={style.DashTop}></div> : ""}

        
        <div className={style.topwrap}>
        {(step === 2 || step === 3) && !verified ? (
          <BackButton  onClick={handleBackClick} />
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

            <p style={{ color: '#F7F7F7', fontSize: '20px', fontWeight: '600' }}>Login Successful</p>
            <p style={{ color: '#F7F7F7', fontSize: '14px', fontWeight: '600' }}>Time to Explore, {profileData.fullName}</p>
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
                    <OtpForm  otp={otp} setOtp={setOtp} />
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
                        className={style.resendButton}
                        style={{ cursor: "pointer" }}
                      >
                        Resend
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

                {step === 1 && (
                <p className={style.accept}>By clicking on Continue, I accept the <strong><Link href="/terms">Terms & Conditions</Link> &  <Link href="/privacy">Privacy Policy</Link></strong></p>
                )}
              </div>
            </form>
          </>
        )}
      </div>
    </div>
    <ClientRouteTracker />
    </>
  );
}
