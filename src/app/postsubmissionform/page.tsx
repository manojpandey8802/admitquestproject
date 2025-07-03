"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import BackButton from "@/components/BackButton/BackButton";
import Image from "next/image";
import helpIcon from "../../../public/images/helpImage.svg";
import styles from "./postApp.module.scss";
import ContactUs from "@/components/Contact/ContactUs";
import SignatureModal from "./components/Signature";
import UploadView from "./components/UploadView";
import { useSession } from "next-auth/react";
import ProgressBar from "./components/progressBar";
import { getStateCityByPincode, getStates, getCitiesByStateFetch } from "@/api/services/states";
import { updateProfileSection } from "@/api/services/auth";
import { useGetProfileDetails, isBasicDetailsFilled, isEducationalDocsFilled, isIdentityDocsFilled } from "@/hooks/useProfile";
import animationSuccess from "../../../public/images/Success.json";
import dynamic from "next/dynamic";
import { useUser } from "@/context/UserContext";
import { orderDataFetched } from "@/api/services/auth";

const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import {StepName,
  stepsOrder,
  FormState,
  UploadsState,
  StateType } from "@/ types/type";
  const initialFormState: FormState = {
    complete_address: "",
    pin_code: "",
    state_id: null,  
    city_id: null,  
    has_domicile: false,
    guardian_type: "Father",  
    guardian_name: "",
    guardian_mobile: "",
    guardian_occupation: "",
    category: "",
    selectdocument: "",
  };

const initialUploadsState: UploadsState = {
  domicile_certificate: { file: null, fileUrl: "" },
  passport_photo: { file: null, fileUrl: "" },
  id_proof_front: { file: null, fileUrl: "" },
  id_proof_back: { file: null, fileUrl: "" },
  category_certificate: { file: null, fileUrl: "" },
  marksheet_10: { file: null, fileUrl: "" },
  marksheet_12: { file: null, fileUrl: "" },
  ug_document: { file: null, fileUrl: "" },
  pg_document: { file: null, fileUrl: "" },
  signature_document: { file: null, fileUrl: "" },
  
};

const PostAppForm = () => {

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const step: StepName = stepsOrder[currentStepIndex];
  const [form, setForm] = useState<FormState>(initialFormState);
  const [uploads, setUploads] = useState<UploadsState>(initialUploadsState);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isContactUsOpen, setIsContactUsOpen] = useState(false);
  const [isStepFilled, setIsStepFilled] = useState(false);
  const [states, setStates] = useState<StateType[]>([]);
  const [cities, setCities] = useState<{ id: number; name: string }[]>([]);
  const [isSignatureUsOpen, setIsSignatureUsOpen] = useState(false);
  const { data: session } = useSession();
  const { profileForm, uploadedFiles } = useGetProfileDetails();
  const [showSignatureSuccess, setShowSignatureSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useUser();
  const degreename = user?.course?.degree?.name
  const [latestOrderNo, setLatestOrderNo] = useState<string | null>(null);



  useEffect(() => {
    if (profileForm && uploadedFiles) {
      setForm(profileForm);
      
      // Only set uploads from server if local uploads are empty
      setUploads(prev => {
        const merged: UploadsState = { ...prev };
        for (const key in uploadedFiles) {
          const typedKey = key as keyof UploadsState;
          if (!prev[typedKey]?.file && !prev[typedKey]?.fileUrl) {
            merged[typedKey] = uploadedFiles[typedKey];
          }
        }
        return merged;
      });
    }
  }, [profileForm, uploadedFiles]);

   useEffect(() => {
      // Only run if profileForm and uploadedFiles are loaded
      if (profileForm && uploadedFiles) {
        if (!isBasicDetailsFilled(profileForm, uploadedFiles)) {
          setCurrentStepIndex(0); // basic_detail_section
        } else if (!isIdentityDocsFilled(profileForm, uploadedFiles)) {
          setCurrentStepIndex(1); // identity_document_section
        } else if (!isEducationalDocsFilled(uploadedFiles)) {
          setCurrentStepIndex(2); // educational_document_section
        } else {
          setCurrentStepIndex(0); // completed state or signature
        }
      }
    }, [profileForm, uploadedFiles]);


  useEffect(() => {
    const fetchStates = async () => {
      try {
        const res = await getStates();
        if (res.success) {
          setStates(res.data ?? []);
          
        } else {
          console.error("Failed to fetch states");
        }
      } catch (err) {
        console.error("Error fetching states:", err);
      }
    };

    fetchStates();
  }, []);

  useEffect(() => {
    const loadCitiesIfStateSelected = async () => {
      if (form.state_id) {
        const res = await getCitiesByStateFetch(form.state_id);
        if (res.success && Array.isArray(res.data)) {
          setCities(res.data);
        } else {
          setCities([]);
        }
      }
    };

    loadCitiesIfStateSelected();
  }, [form.state_id]);

  const handleCheckPincode = async (pincode: string) => {
    try {
      const res = await getStateCityByPincode(pincode);

      if (res.success && Array.isArray(res.data) && res.data.length > 0) {
        const { state, city } = res.data[0];
      

        const matchedState = states.find((s) => s.id === state?.id);

        if (matchedState && city?.id) {
          setForm((prev) => ({
            ...prev,
            state_id: matchedState.id,
            city_id: city.id,
          }));
          setErrors((prev) => ({ ...prev, pin_code: "" }));
        } else {
          throw new Error("State or city not matched.");
        }
      } else {
        throw new Error("Invalid pincode data.");
      }
    } catch (error) {
      if (error instanceof Error) {
        console.warn("Pincode lookup failed:", error.message);
      } else {
        console.warn("Pincode lookup failed:", error);
      }
      setForm((prev) => ({ ...prev, state_id: null, city_id: null }));
      setErrors((prev) => ({ ...prev, pin_code: "Pincode not matched" }));
    }
  };

  const fetchLatestOrder = async () => {
    const token = session?.accessToken;
    if (!token) return;
    const { success, data } = await orderDataFetched(token);
    if (success && Array.isArray(data) && data.length > 0) {
      setLatestOrderNo(data[0].order_no); // or find the correct order if needed
    }
  };



  const isStepDataChanged = () => {
  switch (step) {
    case "basic_detail_section":
      return (
        form.complete_address !== profileForm?.complete_address ||
        form.pin_code !== profileForm?.pin_code ||
        form.state_id !== profileForm?.state_id ||
        form.city_id !== profileForm?.city_id ||
        form.has_domicile !== profileForm?.has_domicile ||
        form.guardian_type !== profileForm?.guardian_type ||
        form.guardian_name !== profileForm?.guardian_name ||
        form.guardian_mobile !== profileForm?.guardian_mobile ||
        form.guardian_occupation !== profileForm?.guardian_occupation ||
        !!uploads.domicile_certificate.file
      );
    case "identity_document_section":
      return (
        form.selectdocument !== profileForm?.selectdocument ||
        form.category !== profileForm?.category ||
        !!uploads.passport_photo.file ||
        !!uploads.id_proof_front.file ||
        !!uploads.id_proof_back.file ||
        !!uploads.category_certificate.file
      );
    case "educational_document_section":
      return (
        !!uploads.marksheet_10.file ||
        !!uploads.marksheet_12.file ||
        !!uploads.ug_document.file ||
        !!uploads.pg_document.file
      );
    default:
      return false;
  }
};

const validateFields = useCallback((step: StepName) => {
  const newErrors: { [key: string]: string } = {};

  switch (step) {
    case "basic_detail_section":
      if (!form.complete_address.trim())
        newErrors.complete_address = "Address is required.";
      if (!form.pin_code.trim())
        newErrors.pin_code = "Pin code is required.";
      else if (form.pin_code.length > 10)
        newErrors.pin_code = "Pin code max length is 10.";
      if (!form.city_id) newErrors.city_id = "City is required.";
      if (!form.state_id) newErrors.state_id = "State is required.";
      if (!form.guardian_type)
        newErrors.guardian_type = "Guardian type is required.";
      if (!form.guardian_name.trim())
        newErrors.guardian_name = "Guardian name is required.";
      if (!form.guardian_mobile.trim()) {
        newErrors.guardian_mobile = "Guardian mobile is required.";
      } else if (!/^[0-9]{10}$/.test(form.guardian_mobile)) {
        newErrors.guardian_mobile = "Guardian mobile must be a 10-digit number.";
      }
      if (!form.guardian_occupation.trim())
        newErrors.guardian_occupation = "Occupation is required.";
     if (
        form.has_domicile &&
        !uploads.domicile_certificate.file &&
        !uploads.domicile_certificate.fileUrl
      ) {
        newErrors.domicile_certificate = "Domicile certificate is required.";
      }
      break;

    case "identity_document_section":
    if (!form.selectdocument)
      newErrors.selectdocument = "Document type is required.";
    if (!uploads.passport_photo.file && !uploads.passport_photo.fileUrl)
      newErrors.passport_photo = "Passport photo is required.";
    if (!uploads.id_proof_front.file && !uploads.id_proof_front.fileUrl)
      newErrors.id_proof_front = "ID proof front is required.";
    if (!uploads.id_proof_back.file && !uploads.id_proof_back.fileUrl)
      newErrors.id_proof_back = "ID proof back is required.";
    if (!form.category.trim())
      newErrors.category = "Category is required.";
    break;

  case "educational_document_section":
    if (!uploads.marksheet_10.file && !uploads.marksheet_10.fileUrl)
      newErrors.marksheet_10 = "10th marksheet is required.";
    if (!uploads.marksheet_12.file && !uploads.marksheet_12.fileUrl)
      newErrors.marksheet_12 = "12th marksheet is required.";
    break;

    default:
      break;
  }

  return newErrors;
}, [form, uploads]);

useEffect(() => {
  const errors = validateFields(step);
  setIsStepFilled(Object.keys(errors).length === 0);
}, [form, uploads, step, validateFields]);


  

  const handleBackClick = () => {
  if (currentStepIndex > 0) {
    setCurrentStepIndex(currentStepIndex - 1);
  } else {
    window.history.back();
  }
};

    const handleInputChange = (
      key: keyof FormState,
      value: string | boolean | number | null
    ) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    };

  

 const handleFileChange = (field: keyof UploadsState) => (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const fileUrl = URL.createObjectURL(file);

  setUploads(prev => ({
    ...prev,
    [field]: {
      file,
      fileUrl,
    },
  }));
};


  const handleReupload = (key: keyof UploadsState) => () => {
    setUploads((prev) => ({
      ...prev,
      [key]: { file: null, fileUrl: "" },
    }));
 
  
  };

  function buildFormData(section: string, data: Record<string, unknown> = {}, fileFields: Record<string, File | null> = {}) {
    const fd = new FormData();
    fd.append("section", section);
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        fd.append(key, String(value));
      }
    });
    Object.entries(fileFields).forEach(([key, file]) => {
      if (file) {
        fd.append(key, file);
      }
    });
    return fd;
  }
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
 
  const validationErrors = validateFields(step);
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
     setIsSubmitting(false);
    const firstErrorKey = Object.keys(validationErrors)[0];
    const firstErrorInput = document.querySelector(`[name="${firstErrorKey}"]`);
    if (firstErrorInput)
      firstErrorInput.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const token = session?.accessToken ?? "";

  // Handle case where data has NOT changed
  if (!isStepDataChanged()) {
    // Special case for educational documents
    if (step === "educational_document_section") {
      setIsSignatureUsOpen(true);
       setIsSubmitting(false);
      return;
    }

    // Normal flow for unchanged non-educational steps
    if (currentStepIndex < stepsOrder.length - 1) {
      setCurrentStepIndex((i) => i + 1);
      setErrors({});
    } else {
      setIsSubmitting(false);
    }
    return;
  }

  // Proceed with API call for changed data
  try {
    setIsSubmitting(true);
    switch (step) {
      case "basic_detail_section": {
        const data = {
          complete_address: form.complete_address,
          pin_code: form.pin_code,
          state_id: Number(form.state_id),
          city_id: Number(form.city_id),
          has_domicile: form.has_domicile,
          guardian_type: form.guardian_type,
          guardian_name: form.guardian_name,
          guardian_mobile: form.guardian_mobile,
          guardian_occupation: form.guardian_occupation,
        };
        const fileFields: Record<string, File | null> = {
          domicile_certificate: form.has_domicile ? uploads.domicile_certificate.file : null,
        };
        if (form.has_domicile && uploads.domicile_certificate?.file) {
          const fd = buildFormData("basic_detail_section", data, fileFields);
          await updateProfileSection(token, "basic_detail_section", fd);
        
        } else {
          await updateProfileSection(token, "basic_detail_section", { section: "basic_detail_section", ...data });

        }
        
        break;
      }
      case "identity_document_section": {
        const data = {
          proof_type: form.selectdocument,
          category: form.category,
        };
        const fileFields = {
          passport_photo: uploads.passport_photo.file,
          id_proof_front: uploads.id_proof_front.file,
          id_proof_back: uploads.id_proof_back.file,
          category_certificate: uploads.category_certificate.file,
        };
        const fd = buildFormData("identity_document_section", data, fileFields);
        await updateProfileSection(token, "identity_document_section", fd);
     
        break;
      }
      case "educational_document_section": {
        const fileFields = {
          marksheet_10: uploads.marksheet_10.file,
          marksheet_12: uploads.marksheet_12.file,
          ug_document: uploads.ug_document.file,
          pg_document: uploads.pg_document.file,
        };
        const fd = buildFormData("educational_document_section", {}, fileFields);
        await updateProfileSection(token, "educational_document_section", fd);
        setIsSignatureUsOpen(true);
        setIsSubmitting(false);
        return;
       
      }

      default:
        
        break;
    }

    // Go to next step
    if (currentStepIndex < stepsOrder.length - 1) {
      setCurrentStepIndex((i) => i + 1);
      setErrors({});
       setIsSubmitting(false); 
    } else {
      setIsSubmitting(false);
    }

  } catch (err: unknown) {
     setIsSubmitting(false);
    
    if (err instanceof Error) {
      
    } else {
   
    }
  }
  finally {
    setIsSubmitting(false); 
  }
};

const handleSignatureSectionSubmit = async (file: File | null) => {
  // If no new file and there is already a prefilled signature, just show Lottie and advance
  if (!file && uploads.signature_document.fileUrl) {
    setShowSignatureSuccess(true);
    fetchLatestOrder();
    setIsSignatureUsOpen(false);
    setCurrentStepIndex((i) => i + 1);

    return;
  }
  // If no file at all, show error
  if (!file) {
    setErrors((prev) => ({
      ...prev,
      signature_document: "Signature file is required.",
    }));
    return;
  }
  // If new file, upload and then show Lottie
  const token = session?.accessToken ?? "";
  const signaturesec = new FormData();
  signaturesec.append("section", "signature_section");
  signaturesec.append("signature", file);
  try {
    setIsSubmitting(true);
    await updateProfileSection(token, "signature_section", signaturesec);
    setIsSignatureUsOpen(false);
    setCurrentStepIndex((i) => i + 1);
    setErrors({});
    setShowSignatureSuccess(true);

  } catch (err: unknown) {
    setErrors((prev) => ({
      ...prev,
      signature_document:
        typeof err === "object" && err !== null && "message" in err
          ? (err as { message: string }).message
          : "Failed to upload signature. Please try again.",
    }));
  }
  finally {
    setIsSubmitting(false); // Stop loader
  }
};

  const renderStepForm = () => {
    switch (step) {
      case "basic_detail_section":
        return (
          <div className={styles.poststep}>
            <p>Basic Details</p>
            <div className={styles.inputallWrapper}>
              {/* Complete Address */}
              <div className={styles.inputWrapper}>
                <label className={styles.label}>Your complete address</label>
                <textarea
                  name="complete_address"
                  placeholder="Enter your complete address"
                  className={`${styles.textarea} ${
                    errors.complete_address ? styles.errorBorder : ""
                  }`}
                  rows={4}
                  value={form.complete_address}
                  onChange={(e) =>
                    handleInputChange("complete_address", e.target.value)
                  }
                />
                {errors.complete_address && (
                  <div className={styles.error}>{errors.complete_address}</div>
                )}
              </div>

              {/* Pin Code */}
              <div className={styles.inputWrapper}>
                <label className={styles.label}>Your Pin Code</label>
                  <input
                  type="text"
                  name="pin_code"
                  value={form.pin_code}
                  placeholder="Pin Code"
                  className={`${styles.inputField} ${errors.pin_code ? styles.errorBorder : ""}`}
                  onChange={(e) => {
                    const rawValue = e.target.value.replace(/\D/g, "").slice(0, 6); // Only digits, max 6
                    handleInputChange("pin_code", rawValue);
                    if (rawValue.length === 6 && rawValue !== form.pin_code) {
                      handleCheckPincode(rawValue);
                    }
                    if (rawValue.length < 6 && form.pin_code.length === 6) {
                      setForm((prev) => ({ ...prev, state_id: null, city_id: null }));
                      setErrors((prev) => ({ ...prev, pin_code: "" }));
                    }
                  }}
                />
                {errors.pin_code && (
                  <div className={styles.error}>{errors.pin_code}</div>
                )}
              </div>

              {/* State */}
              <div className={styles.inputWrapper}>
                <label className={styles.label}>Your current state</label>
                <select
                  name="state_id"
                  value={form.state_id ?? ""}
                  className={`${styles.inputField} ${errors.state_id ? styles.errorBorder : ""}`}
                  onChange={async (e) => {
                  const stateId = e.target.value === "" ? null : Number(e.target.value);
                  handleInputChange("state_id", stateId);
                }}
                >
                  <option value="">Select your state</option>
                  {states.map((state) => (
                    <option key={state.id} value={state.id}>
                      {state.name}
                    </option>
                  ))}
                </select>
                {errors.state_id && (
                  <div className={styles.error}>{errors.state_id}</div>
                )}
              </div>
              {/* City */}
              <div className={styles.inputWrapper}>
                <label className={styles.label}>Your current city</label>
                  <select
                  name="city_id"
                  value={form.city_id ?? ""}
                  onChange={(e) => handleInputChange("city_id", Number(e.target.value))}
                  className={`${styles.inputField} ${errors.city_id ? styles.errorBorder : ""}`}
                >
                  <option value="">Select your city</option>
                  {cities.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.name}
                    </option>
                  ))}
                </select>
                {errors.city_id && (
                  <div className={styles.error}>{errors.city_id}</div>
                )}
              </div>

          

              {/* Has Domicile Checkbox */}
              <div className={styles.checkboxwrapper}>
                <div className={styles.checkbox}>
                  <input
                    type="checkbox"
                    id="has_domicile"
                    checked={form.has_domicile}
                    onChange={(e) => handleInputChange("has_domicile", e.target.checked)}
                  />
                </div>
                <div className={styles.checkboxcontent}>
                  <label htmlFor="has_domicile">
                    I hold a domicile document for the state chosen
                  </label>
                  <p>Checking this ensures you&apos;re considered for state-specific advantages.</p>
                </div>
              </div>

              {/* Domicile Upload */}
              {form.has_domicile && (
                <UploadView
                  file={uploads.domicile_certificate.file}
                  fileUrl={uploads.domicile_certificate.fileUrl}
                  onChange={handleFileChange("domicile_certificate")}
                  onReupload={handleReupload("domicile_certificate")}
                  label="Domicile Certificate"
                  uploadText="Domicile Certificate"
                  accept="application/pdf,image/jpeg,image/png,image/webp"
                  maxSizeKB={1024}
                  minsizeKB={200}
                  id="domicile-upload"
                />
              )}
              {errors.domicile_certificate && (
                <div className={styles.error}>{errors.domicile_certificate}</div>
              )}
              

            {/* Guardian Type */}
              <div className={styles.inputWrapper}>
                <label className={styles.label}>Enter guardian’s details</label>
                <div className={styles.radioGroup}>
                  {["Father", "Mother", "Guardian"].map((type) => (
                    <label key={type} className={styles.radioLabel}>
                      <input
                        type="radio"
                        name="guardian_type"
                        value={type}
                        checked={form.guardian_type === type}
                        onChange={() => handleInputChange("guardian_type", type)}
                      />
                      {type}
                    </label>
                  ))}
                </div>
                {errors.guardian_type && (
                  <div className={styles.error}>{errors.guardian_type}</div>
                )}
              </div>

             
                {/* Guardian Name */}
                <div className={styles.inputWrapper}>
                  <label className={styles.label}>
                    {form.guardian_type === "Mother"
                      ? "Enter your mother Name"
                      : form.guardian_type === "Guardian"
                      ? "Enter your guardian Name"
                      : "Enter your father Name"}
                  </label>
                  <input
                    type="text"
                    name="guardian_name"
                    value={form.guardian_name}
                    placeholder={
                      form.guardian_type === "Mother"
                        ? "Mother Name"
                        : form.guardian_type === "Guardian"
                        ? "Guardian Name"
                        : "father Name"
                    }
                    className={`${styles.inputField} ${
                      errors.guardian_name ? styles.errorBorder : ""
                    }`}
                    onChange={(e) => handleInputChange("guardian_name", e.target.value)}
                  />
                  {errors.guardian_name && (
                    <div className={styles.error}>{errors.guardian_name}</div>
                  )}
                </div>

                {/* Guardian Mobile */}
                <div className={styles.inputWrapper}>
                  <label className={styles.label}>
                    {form.guardian_type === "Mother"
                      ? "Enter your mother mobile number"
                      : form.guardian_type === "Guardian"
                      ? "Enter your guardian mobile number"
                      : "Enter your father mobile number"}
                  </label>
                  <input
                    type="text"
                    name="guardian_mobile"
                    value={form.guardian_mobile}
                    placeholder={
                      form.guardian_type === "Mother"
                        ? "Mother Mobile No"
                        : form.guardian_type === "Guardian"
                        ? "Guardian Mobile No"
                        : "Father Mobile No"
                    }
                    className={`${styles.inputField} ${
                      errors.guardian_mobile ? styles.errorBorder : ""
                    }`}
                    
                    onChange={(e) => {
                      const value = e.target.value;
                      if (/^\d{0,10}$/.test(value)) {
                        handleInputChange("guardian_mobile", value);
                      }
                    }}
                  />
                  {errors.guardian_mobile && (
                    <div className={styles.error}>{errors.guardian_mobile}</div>
                  )}
                </div>

                {/* Guardian Occupation */}
              <div className={styles.inputWrapper}>
                  <label className={styles.label}>
                    {form.guardian_type === "Mother"
                      ? "Select mother Occupation"
                      : form.guardian_type === "Guardian"
                      ? "Select guardian Occupation"
                      : "Select father Occupation"}
                  </label>
                  <select
                    name="guardian_occupation"
                    value={form.guardian_occupation}
                    className={`${styles.inputField} ${
                      errors.guardian_occupation ? styles.errorBorder : ""
                    }`}
                    onChange={(e) => handleInputChange("guardian_occupation", e.target.value)}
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
                  {errors.guardian_occupation && (
                    <div className={styles.error}>{errors.guardian_occupation}</div>
                  )}
                </div>



              <div className={`${styles.inputWrapper} ${styles.btnbottomwrap}`}>
                <ProgressBar
                  fields={[
                    form.complete_address,
                    form.pin_code,
                    form.city_id ? "filled" : "",
                    form.state_id ? "filled" : "",
                    form.guardian_type,
                    form.guardian_name,
                    form.guardian_mobile,
                    form.guardian_occupation,
                  ]}
                />
                <button type="submit"  className={`${styles.nextbtn} ${isStepFilled ? styles.filbtn : ""}`}
                 disabled={!isStepFilled || isSubmitting}>
                   {isSubmitting ? (
                      <div className={styles.loaderOverlay}>
                        <div className={styles.spinner}></div>
                      </div>
                    ) : (
                      "Next"
                    )}
               
                </button>
                
              </div>
            </div>
          </div>
        );

      case "identity_document_section":
        return (
          <div className={styles.poststep}>
            <p>Upload Identity Documents</p>
            <div className={styles.inputallWrapper}>
              
                <UploadView
                  file={uploads.passport_photo.file}
                  fileUrl={uploads.passport_photo.fileUrl}
                  onChange={handleFileChange("passport_photo")}
                  onReupload={handleReupload("passport_photo")}
                  label="Please upload your photo"
                  uploadText="Passport Size Photo"
                  accept="application/pdf,image/jpeg,image/png,image/webp"
                  maxSizeKB={1024}
                  minsizeKB={100}
                  id="passport-photo-upload"
  
                />
                {errors.passport_photo && (
                  <div className={styles.error}>{errors.passport_photo}</div>
                )}

              <div className={styles.inputWrapper}>
                <label className={styles.label}>Please select document for ID Proof</label>
                <select
                  name="selectdocument"
                  value={form.selectdocument}
                  className={`${styles.inputField} ${
                    errors.selectdocument ? styles.errorBorder : ""
                  }`}
                  onChange={(e) => handleInputChange("selectdocument", e.target.value)}
                >
                  <option value="">Select Category</option>
                  <option value="Aadhaar Card">Aadhaar Card</option>
                  <option value="PAN Card">PAN Card</option>
                  <option value="Voter ID">Voter ID</option>
                  <option value="Passport">Passport</option>
                  <option value="Driving License">Driving License</option>
                  <option value="Government Employee ID">Government</option>
                  <option value="Other">Other</option>
                </select>
                {errors.selectdocument && (
                  <div className={styles.error}>{errors.selectdocument}</div>
                )}
              </div>

                <UploadView
                  file={uploads.id_proof_front.file}
                  fileUrl={uploads.id_proof_front.fileUrl}
                  onChange={handleFileChange("id_proof_front")}
                  onReupload={handleReupload("id_proof_front")}
                  label="Upload ID Proof Front"
                  uploadText="ID Front"
                  accept="application/pdf,image/jpeg,image/png,image/webp"
                  maxSizeKB={5120}
                  minsizeKB={200}
                  id="id-proof-front-upload"
                />
                {errors.id_proof_front && (
                  <div className={styles.error}>{errors.id_proof_front}</div>
                )}

                <UploadView
                  file={uploads.id_proof_back.file}
                  fileUrl={uploads.id_proof_back.fileUrl}
                  onChange={handleFileChange("id_proof_back")}
                  onReupload={handleReupload("id_proof_back")}
                  label="Upload ID Proof Back"
                  uploadText="ID Back"
                  accept="application/pdf,image/jpeg,image/png,image/webp"
                  maxSizeKB={5120}
                  minsizeKB={200}
                  id="id-proof-back-upload"
                />
               {errors.id_proof_back && (
                <div className={styles.error}>{errors.id_proof_back}</div>
              )}
         

             <div className={styles.inputWrapper}>
                <label className={styles.label}>Please select category</label>
                <select
                  name="category"
                  value={form.category}
                  className={`${styles.inputField} ${errors.category ? styles.errorBorder : ""}`}
                  onChange={(e) => handleInputChange("category", e.target.value)}
                >
                  <option value="">Select Category</option>
                  <option value="General">General</option>
                  <option value="Scheduled Caste (SC)">Scheduled Caste (SC)</option>
                  <option value="Scheduled Tribe (ST)">Scheduled Tribe (ST)</option>
                  <option value="Other Backward Class - Non Creamy Layer (OBC-NCL)">Other Backward Class - Non Creamy Layer (OBC-NCL)</option>
                  <option value="Economically Weaker Section (EWS)">Economically Weaker Section (EWS)</option>
                  <option value="Persons with Disabilities (PwD)">Persons with Disabilities (PwD)</option>
                  <option value="Minority (Muslim/Christian/Others)">Minority (Muslim/Christian/Others)</option>
                  <option value="Defence Quota">Defence Quota</option>
                  <option value="Sports Quota">Sports Quota</option>
                  <option value="Management Quota">Management Quota</option>
                  <option value="NRI Quota">NRI Quota</option>
                  <option value="Foreign National">Foreign National</option>
                  <option value="Kashmiri Migrant">Kashmiri Migrant</option>
                  <option value="Jammu & Kashmir Resident">Jammu & Kashmir Resident</option>
                  <option value="Ex-Servicemen">Ex-Servicemen</option>
                  <option value="Other">Other</option>
                </select>

                {errors.category && (
                  <div className={styles.error}>{errors.category}</div>
                )}
              </div>

              <UploadView
                  file={uploads.category_certificate.file}
                  fileUrl={uploads.category_certificate.fileUrl}
                  onChange={handleFileChange("category_certificate")}
                  onReupload={handleReupload("category_certificate")}
                  label="Upload Category Certificate"
                  uploadText="Category Certificate"
                  accept="application/pdf,image/jpeg,image/png,image/webp"
                  maxSizeKB={2048}
                  minsizeKB={100}
                  id="category_certificate"
                />

              <div className={`${styles.inputWrapper} ${styles.btnbottomwrap}`}>
                <ProgressBar
                  fields={[
                    uploads.passport_photo.file || uploads.passport_photo.fileUrl ? "filled" : "",
                      form.category,
                      uploads.id_proof_front.file || uploads.id_proof_front.fileUrl ? "filled" : "",
                      uploads.id_proof_back.file || uploads.id_proof_back.fileUrl ? "filled" : "",
                  ]}
                />
                <button
                  type="submit"
                  className={`${styles.nextbtn} ${isStepFilled ? styles.filbtn : ""}`}
                  disabled={!isStepFilled || isSubmitting}
                >
                  {isSubmitting ? (
                    <div className={styles.loaderOverlay}>
                      <div className={styles.spinner}></div>
                    </div>
                  ) : (
                    "Next"
                  )}
                </button>
              </div>
            </div>
          </div>
        );

      case "educational_document_section":
        return (
          <div className={styles.poststep}>
            <p>Educational Documents</p>
            <div className={styles.inputallWrapper}>
              <UploadView
                file={uploads.marksheet_10.file}
                fileUrl={uploads.marksheet_10.fileUrl}
                onChange={handleFileChange("marksheet_10")}
                onReupload={handleReupload("marksheet_10")}
                label="Please upload 10th Mark sheet "
                uploadText="10th Marksheet"
                accept="application/pdf,image/jpeg,image/png,image/webp"
                maxSizeKB={2048}
                minsizeKB={200}
                id="marksheet-10-upload"
              />
              {errors.marksheet_10 && (
                <div className={styles.error}>{errors.marksheet_10}</div>
              )}

              <UploadView
                file={uploads.marksheet_12.file}
                fileUrl={uploads.marksheet_12.fileUrl}
                onChange={handleFileChange("marksheet_12")}
                onReupload={handleReupload("marksheet_12")}
                label="Please upload 12th Mark sheet "
                uploadText="12th Marksheet"
                accept="application/pdf,image/jpeg,image/png,image/webp"
                maxSizeKB={2048}
                minsizeKB={200}
                id="marksheet-12-upload"
              />
              {errors.marksheet_12 && (
                <div className={styles.error}>{errors.marksheet_12}</div>
              )}


              {degreename === "PG" && (
                  <>
                    <UploadView
                      file={uploads.ug_document.file}
                      fileUrl={uploads.ug_document.fileUrl}
                      onChange={handleFileChange("ug_document")}
                      onReupload={handleReupload("ug_document")}
                      label="Please upload UG Document (Optional)"
                      uploadText="UG Document"
                      accept="application/pdf,image/jpeg,image/png,image/webp"
                      maxSizeKB={2048}
                      minsizeKB={200}
                      id="ug-document"
                    />
                    {errors.ug_document && (
                      <div className={styles.error}>{errors.ug_document}</div>
                    )}
                  </>
                )}

              {degreename === "PG" && (
                <>
                  <UploadView
                    file={uploads.pg_document.file}
                    fileUrl={uploads.pg_document.fileUrl}
                    onChange={handleFileChange("pg_document")}
                    onReupload={handleReupload("pg_document")}
                    label="Please upload PG Document (Optional) "
                    uploadText="PG Document"
                    accept="application/pdf,image/jpeg,image/png,image/webp"
                    maxSizeKB={2048}
                    minsizeKB={200}
                    id="pg-document"
                  />
                </>

              )}

              <div className={`${styles.inputWrapper} ${styles.btnbottomwrap}`}>
             
             <button
                type="submit"
                className={`${styles.nextsumbitbtn} ${isStepFilled ? styles.filsumbitbtn : ""}`}
                disabled={!isStepFilled || isSubmitting}
              >
                {isSubmitting ? (
                  <div className={styles.loaderOverlay}>
                    <div className={styles.spinner}></div>
                  </div>
                ) : (
                  "Submit"
                )}
              </button>

         
              </div>
                <SignatureModal
                isOpen={isSignatureUsOpen}
                onClose={setIsSignatureUsOpen}
                onUpload={handleSignatureSectionSubmit}
                minsizeKB={50}
                maxSizeKB={1024}
                fileUrl={uploads?.signature_document?.fileUrl || ""}
              />
            </div>
          </div>
        );

       

     default:
      return (
        <>
          {showSignatureSuccess && (
            <div className={styles.signaturelottieModal}>
              <DynamicLottie
                animationData={animationSuccess}
                loop={false}
                style={{ width: 200, height: 200 }}
              />
              <h3>Documents Submitted Successfully</h3>
              <p>Your documents for application {latestOrderNo ? `(${latestOrderNo})` : ""} have been received. Stay ready—your dream college awaits!</p>
          
             <Link href="profile/applications" className={styles.trackbtn}>Track your Application</Link>
             <Link href="/" className={styles.backhome}>Back Home</Link>
            </div>
          )}
        </>
      );
    }
  };

  return (
    <>
      <div className={styles.postappwrapper}>
      {!showSignatureSuccess && (
      <div className={styles.topHeader}>
          <div className={styles.topHeaderpost}>
            <BackButton onClick={handleBackClick} />
            <p>Documents</p>
          </div>
          <Image
            src={helpIcon}
            alt="help icon"
            width={58}
            height={24}
            priority
            onClick={() => setIsContactUsOpen(true)}
          />
        </div>
      )}
      

        <div className={styles.postappformwrapper}>
          <form className={styles.form} onSubmit={handleSubmit}>
            {renderStepForm()}
          </form>
        </div>
      </div>

      <ContactUs isOpen={isContactUsOpen} onClose={() => setIsContactUsOpen(false)} />
    
     
    </>
  );
};

export default PostAppForm;
