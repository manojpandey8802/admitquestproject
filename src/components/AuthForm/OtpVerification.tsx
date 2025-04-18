
'use client';
import React from "react";
import style from "../AuthForm/signinUp.module.scss";



interface OtpFormProps {
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
 


}



export default function OtpForm({otp, setOtp }: OtpFormProps) {
 
  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>, i: number) => {
    const { value } = e.target;
  
    // If user pasted all 4 digits in one box (common on mobile)
    if (value.length > 1 && /^\d{4}$/.test(value)) {
      const newOtp = value.split("");
      setOtp(newOtp);
      return;
    }
  
    // Regular single digit input
    if (/^\d$/.test(value)) {
      const newOtp = [...otp];
      newOtp[i] = value;
      setOtp(newOtp);
  
      if (i < otp.length - 1) {
        const nextInput = e.target.nextElementSibling as HTMLInputElement | null;
        nextInput?.focus();
      }
    }
  };
  const handleOtpKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, i: number) => {
    const target = e.target as HTMLInputElement;
  
    if (e.key === "Backspace") {
      const newOtp = [...otp];
    
      // If the current input is empty, we should focus on the previous one after clearing it
      if (newOtp[i] === "") {
        if (i > 0) {
          // Clear the previous input and move focus to it
          newOtp[i - 1] = "";
          setOtp(newOtp);
          
          // Focus on the previous input field
          const prevInput = target.previousElementSibling as HTMLInputElement | null;
          prevInput?.focus();
        }
      } else {
        // Clear the current input and keep focus on the same field
        newOtp[i] = "";
        setOtp(newOtp);
    
        // Focus remains on the current input field
        const currentInput = target as HTMLInputElement;
        currentInput?.focus();
      }
    }
    
  
    //Handle retyping over an existing value
    if (/^\d$/.test(e.key) && target.value) {
      const newOtp = [...otp];
      newOtp[i] = e.key; // Replace current value immediately
      setOtp(newOtp);
  
      //  Move focus to next input after replacing value
      if (i < otp.length - 1) {
        const nextInput = target.nextElementSibling as HTMLInputElement | null;
        nextInput?.focus();
      }
      e.preventDefault(); // Prevent extra input event from firing
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text").trim();

    if (/^\d{4}$/.test(pastedText)) {
      const newOtp = pastedText.split("");
      setOtp(newOtp);
    }
  };

  return (
    <>
      <div className={style.otpinputwrap}>
      {[...Array(4)].map((_, i) => (
          <input
            key={i}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={otp[i]}
            onChange={(e) => handleOtpChange(e, i)}
            onKeyDown={(e) => handleOtpKeyDown(e, i)}
            onPaste={i === 0 ? handlePaste : undefined}
            className={style.otpInput}
            maxLength={1}
            autoFocus={i === 0}
          />
        ))}
      </div>

      <button type="submit"  className={style.verifyButton} disabled={otp.includes("")}>
        Verify
      </button>
    </>
  );
}
