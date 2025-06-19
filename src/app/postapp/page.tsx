"use client";
import { useState } from "react";
import BackButton from "@/components/BackButton/BackButton";
import Image from "next/image";
import helpIcon from "../../../public/images/helpImage.svg";
import { uploader, eye } from "@/constants/images";
import styles from "./postApp.module.scss";
import ContactUs from "@/components/Contact/ContactUs";
import UploadView from "./components/UploadView";
import ProgressBar from "./components/progressBar";

const PostAppForm = () => {
   const [state, setState] = useState("");
  const [isContactUsOpen, setIsContactUsOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [city, setCity] = useState("");
  const [fatherMobileNumber, setFatherMobileNumber] = useState("");
  const [domicileFile, setDomicileFile] = useState<File | null>(null);
  const [domicileFileUrl, setDomicileFileUrl] = useState<string>("");
  const [showDomicileUpload, setShowDomicileUpload] = useState(false);
  const [guardianType, setGuardianType] = useState("");
  const [occupation, setOcuupation] = useState("");

  const handleBackClick = () => {
    window.history.back();
  };

  const handleDomicileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setDomicileFile(file);
    if (file) {
      setDomicileFileUrl(URL.createObjectURL(file));
    } else {
      setDomicileFileUrl("");
    }
  };

  const handleReupload = () => {

    setDomicileFileUrl("");
    // Optionally, reset the file input value
    const input = document.getElementById("domicile-upload") as HTMLInputElement;
    if (input) input.value = "";
  };

  return (
    <>
      <div className={styles.postappwrapper}>
        <div className={styles.topHeader}>
          <div className={styles.topHeaderpost}>
            <BackButton onClick={handleBackClick} />
            <p>Documents</p>
          </div>
          <Image
            src={helpIcon}
            alt="user Icon"
            width={58}
            height={24}
            priority
            onClick={() => setIsContactUsOpen(true)}
          />
        </div>

        <div className={styles.postappformwrapper}>
          <form className={styles.form}>
            <div className={styles.poststep1}>
              <p>Basic Details</p>
              <p>Enter the following details</p>

              <div className={styles.inputallWrapper}>
                <div className={styles.inputWrapper}>
                  <label className={styles.label}>Your complete address</label>
                  <textarea
                    placeholder="Enter your complete address"
                    className={`${styles.textarea}`}
                    rows={4}
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                  />
                </div>
                <div className={styles.inputWrapper}>
                  <label className={styles.label}>Your Pin Code</label>
                  <input
                    type="number"
                    placeholder="Pin Code"
                    value={pinCode}
                    className={`${styles.inputField}`}
                    onChange={e => setPinCode(e.target.value)}
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label className={styles.label}>Your current city</label>
                  <select
                    className={`${styles.inputField}`}
                    value={city}
                    onChange={e => setCity(e.target.value)}
                  >
                    <option value="">Select City</option>
                    <option value="city1">City 1</option>
                    <option value="city2">City 2</option>
                    <option value="city3">City 3</option>
                  </select>
                </div>
                <div className={styles.inputWrapper}>
                  <label className={styles.label}>Your current state</label>
                  <select
                    className={`${styles.inputField}`}
                    value={state}
                    onChange={e => setState(e.target.value)}
                  >
                    <option value="">Select your state</option>
                    <option value="delhi">Delhi</option>
                    <option value="up">Uttar Pradesh</option>
                    <option value="uk">Uttarakhand</option>
                  </select>
                </div>

                <div className={styles.checkboxwrapper}>
                    <div className={styles.checkbox}>
                         <input type="checkbox" id="domicile"  checked={showDomicileUpload}  onChange={e => setShowDomicileUpload(e.target.checked)} />
                    </div>
                    <div className={styles.checkboxcontent}>
                        <label htmlFor="domicile">
                        I hold a domicile document for the state chosen
                        </label>
                        <p>Checking this ensures you're considered for state-specific advantages, if applicable.</p>
                    </div>
                </div>
                {showDomicileUpload && (
                <UploadView
                  file={domicileFile}
                  fileUrl={domicileFileUrl}
                  onChange={handleDomicileChange}
                  onReupload={handleReupload}
                  label="Domicile Certificate"
                  uploadText="Domicile Certificate"
                  accept="application/pdf,image/*"
                  id="domicile-upload"
                />
                )}

               <div className={styles.inputWrapper}>
                <label className={styles.label}>Enter guardian’s details</label>
                <div className={styles.radioGroup}>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="guardianType"
                      value="father"
                      checked={guardianType === "father"}
                      onChange={() => setGuardianType("father")}
                      // onChange={...} for state if needed
                    />
                    Father
                  </label>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="guardianType"
                      value="mother"
                      onChange={() => setGuardianType("mother")}
                      // onChange={...} for state if needed
                    />
                    Mother
                  </label>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="guardianType"
                      value="guardian"
                      onChange={() => setGuardianType("guardian")}
                      // onChange={...} for state if needed
                    />
                    Guardian
                  </label>
                </div>
              </div>
                <div className={styles.inputWrapper}>
                  <label className={styles.label}>Enter your father’s mobile number</label>
                  <input
                    type="Number"
                    placeholder="Enter your father’s mobile number"
                    value={fatherMobileNumber}
                    className={`${styles.inputField}`}
                    onChange={e => setFatherMobileNumber(e.target.value)}
                  />
                </div>
                <div className={styles.inputWrapper}>
                    <label className={styles.label}>Select father’s occupation </label>
                    <select
                      className={`${styles.inputField}`}
                      value={occupation}
                      onChange={e => setOcuupation(e.target.value)}
                    >
                 
                      <option value="">Select Occupation</option>
                      <option value="Self-Employed">Self-Employed</option>
                      <option value="Business Owner">Business Owner</option>
                      <option value="Government Employee">Government Employee</option>
                      <option value="Farmer">Farmer</option>
                      <option value="Homemaker">Homemaker</option>
                      <option value="Retired">Retired</option>
                      <option value="Unemployed">Unemployed</option>
                      <option value="Teacher">Teacher</option>
                      <option value="Doctor">Doctor</option>
                      <option value="Lawyer">Lawyer</option>
                      <option value="Chartered Accountant">Chartered Accountant</option>
                      <option value="Engineer">Engineer</option>
                      <option value="Architect">Architect</option>
                      <option value="Scientist">Scientist</option>
                      <option value="Armed Forces">Armed Forces</option>
                      <option value="Police Personnel">Police Personnel</option>
                      <option value="Consultant">Consultant</option>
                      <option value="Technician">Technician</option>
                      <option value="Artist">Artist</option>
                      <option value="Media Professional">Media Professional</option>
                      <option value="Banker">Banker</option>
                      <option value="Marketing Professional">Marketing Professional</option>
                      <option value="Sales Professional">Sales Professional</option>
                      <option value="Researcher">Researcher</option>
                      <option value="Real Estate Agent">Real Estate Agent</option>
                      <option value="Other">Other</option>
                    </select>
                </div>
                <div className={styles.inputWrapper}>
                  <ProgressBar
                    fields={[
                      address,
                      pinCode,
                      city,
                      state,
                      fatherMobileNumber,
                      guardianType,
                      occupation
                    ]}
                    extraField={domicileFile}
                    includeExtraField={showDomicileUpload}
                  />

                  <button type="submit" className={styles.nextbtn}>Next</button>
                </div>

                 

               
              </div>
            </div>
          </form>
        </div>
      </div>
      <ContactUs
        isOpen={isContactUsOpen}
        onClose={() => setIsContactUsOpen(false)}
      />
    </>
  );
};

export default PostAppForm;