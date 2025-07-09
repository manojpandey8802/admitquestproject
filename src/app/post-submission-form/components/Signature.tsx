import React, { useState } from "react";
import styles from "./signature.module.scss";
import Image from "next/image";
import { closeButtonIcon } from "@/constants/images";
import UploadView from "./UploadView";
interface SignatureModalProps {
  isOpen: boolean;
  onClose: (val: boolean) => void;
  onUpload: (file: File | null) => void;
  minsizeKB?: number;
  maxSizeKB?: number;
  fileUrl?: string; // <-- add this
  
}

const SignatureModal: React.FC<SignatureModalProps> = ({ isOpen, onClose, onUpload, fileUrl, minsizeKB, maxSizeKB }) => {
  const [signatureFile, setSignatureFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setSignatureFile(null);
    onClose(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSignatureFile(file);
  };

  const handleReupload = () => {
    setSignatureFile(null);
  };

const handleSubmit = async () => {
  if (!signatureFile && !fileUrl) return;
  setIsLoading(true);
  try {
    if (onUpload) await onUpload(signatureFile || null);
  } finally {
    setIsLoading(false);
  }
};

  return isOpen ? (
    <div id={styles.signatureUswrapper} role="dialog" aria-modal="true">
      <div className={styles.modalDiv}>
         <button className={styles.closeModalButton} onClick={handleClose}>
            <Image src={closeButtonIcon} alt="close" width={20} height={20} />
          </button>

        <div className={styles.DashTop}></div>
        <div className={styles.topwrap}></div>

        <div className={styles.content}>
          <h2>Add Signature to Proceed</h2>
          <p>Please take your signature in a white paper and upload it here to grant access to use your documents.</p>

          <UploadView
            file={signatureFile}
            fileUrl={signatureFile ? URL.createObjectURL(signatureFile) : fileUrl || ""}
            onChange={handleFileChange}
            onReupload={handleReupload}
            label="Please upload your signature"
            uploadText="Signature"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            maxSizeKB={maxSizeKB ?? 500}
            minsizeKB={minsizeKB}
            id="signature-upload"
          />
          <button
            type="submit"
            className={`${styles.siganturebtn} ${(signatureFile || fileUrl) ? styles.fill : ""}`}
            onClick={handleSubmit}
            disabled={isLoading || (!signatureFile && !fileUrl)}
          >
            {isLoading ? (
              <div className={styles.loaderOverlay}>
                <div className={styles.spinner}></div>
              </div>
            ) : (
              "Submit"
            )}
          </button>
        </div>
      </div>
    </div>
) : null;
};

export default SignatureModal;
