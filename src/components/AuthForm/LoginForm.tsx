import React from "react";
import style from "../AuthForm/signinUp.module.scss";
import Image from "next/image";
import ErrorImage from "../../../public/images/x-circle.svg";

const countryCodes = [{ code: "+91" }, { code: "+1" }, { code: "+44" }, { code: "+61" }];

interface LoginFormProps {
  mobile: string;
  setMobile: (value: string) => void;
  error: string;
  setError: React.Dispatch<React.SetStateAction<string>>;
  handleSubmit: (e: React.FormEvent) => void; // ✅ Function type added
}


export default function LoginForm({ mobile, setMobile, error, setError, handleSubmit }: LoginFormProps) {
  const [countryCode, setCountryCode] = React.useState(countryCodes[0].code);

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (/^\d{0,10}$/.test(value)) {
      setMobile(value); // Updates parent state
    }
  };


  const handleResetError = () => {
    setMobile("");  // ✅ Clear input field
    setError("");   // ✅ Remove error message
  };
  


  return (
    <>
        <div className={style.inputgroup}>
         
          <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} className={style.countryCode}>
            {countryCodes.map(({ code }) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
          <div className={style.inputmidWrapper}>
            <input
              type="tel"
              placeholder="Enter Mobile Number"
              value={mobile}
              onChange={handleMobileChange}
             
              className={`${style.inputField} ${error ? style.errorBorder : ""}`}
              maxLength={10}
            />
            {error && (
              <span className={style.errorIcon}  onClick={handleResetError} ><Image
              src={ErrorImage}
              alt="ErrorImage"
              priority
            /></span>
            )}
            {error && <p className={style.errorMessage}> 
              {error}
            </p>}


          </div>
  
    
        </div>
        <button
              type="submit"
              className={style.submitButton}
              onClick={handleSubmit}>
               Continue
          </button>
       
    </>
  );
}
