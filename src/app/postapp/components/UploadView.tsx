import React from "react";
import Image from "next/image";
import styles from "../postApp.module.scss";
import { eye, uploader, photoframe, uploadwhite } from "@/constants/images";

interface UploadViewProps {
  file: File | null;
  fileUrl: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReupload: () => void;
  label?: string;
  uploadText?: string;
  accept?: string;
  id?: string;
  viewIcon?: any;
  uploadIcon?: any;
  className?: string;
}

const UploadView: React.FC<UploadViewProps> = ({
  file,
  fileUrl,
  onChange,
  onReupload,
  label = "Upload File",
  uploadText = "Choose File",
  accept = "*",
  id = "upload-input",
  viewIcon = eye,
  uploadIcon = uploader,
  className = ""
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [error, setError] = React.useState<string>("");

 const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setError("");
  const file = e.target.files?.[0];
  if (file) {
    const sizeKB = file.size / 1024; // Convert bytes to KB
    if (sizeKB > 100) {
      setError("File size should not exceed 100KB.");
      e.target.value = "";
      return;
    }
  }
  onChange(e);
};


  const handleReuploadClick = () => {
    onReupload();
    setTimeout(() => {
      inputRef.current?.click();
    }, 0);
  };

  return (
    <div className={`${styles.inputWrapper} ${className}`}>
      <label className={styles.label}>{label}</label>
      {file ? (
        <div className={styles.uploadedFileBox}>
          <span>
            <Image
              src={photoframe}
              alt="photoframe"
              width={28}
              height={28}
            />
          </span>
          <p>
            <span className={styles.uploadedFileName}>{file.name}</span>
            <span className={styles.uploadedview}>
              <button
                type="button"
                className={styles.viewButton}
                onClick={() => window.open(fileUrl, "_blank")}
                title="View file"
              >
                <Image
                  src={viewIcon}
                  alt="View"
                  width={13}
                  height={13}
                  priority
                />{" "}
                View
              </button>
            </span>
          </p>
          <button
            type="button"
            className={styles.reuploadButton}
            onClick={handleReuploadClick}
          >
            <Image
              src={uploadwhite}
              alt="Upload"
              width={16}
              height={16}
              priority
            />{" "}
            Reupload
          </button>
        </div>
      ) : (
        <label htmlFor={id} className={styles.customUpload}>
          <Image
            src={uploadIcon}
            alt="Upload"
            width={16}
            height={16}
            priority
            className={styles.uploadIcon}
          />
          <span className={styles.uploadText}>{uploadText}</span>
        </label>
      )}
      <input
        type="file"
        id={id}
        className={styles.hiddenInput}
        onChange={handleFileChange}
        accept={accept}
        ref={inputRef}
      />
      <input
        type="file"
        id={id}
        className={styles.hiddenInput}
        onChange={handleFileChange}
        accept={accept}
        ref={inputRef}
      />
      {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
    </div>
  );
};

export default UploadView;
