import React, { useRef } from "react";
import Image from "next/image";
import styles from "./uploader.module.scss";
import { eye, uploader, photoframe, uploadwhite } from "@/constants/images";
import { StaticImageData } from "next/image";

interface UploadViewProps {
  file: File | null;
  fileUrl: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReupload: () => void;
  label?: string;
  uploadText?: string;
  accept?: string;
  id?: string;
  viewIcon?: StaticImageData | string;
  uploadIcon?: StaticImageData | string;
  className?: string;
  maxSizeKB?: number;
  minsizeKB?: number;
}

const UploadView: React.FC<UploadViewProps> = ({
  file,
  fileUrl,
  onChange,
  label = "Upload File",
  uploadText = "Choose File",
  accept = "*",
  id = "upload-input",
  viewIcon = eye,
  uploadIcon = uploader,
  className = "",
  maxSizeKB = 1024,
  minsizeKB = 100,
}) => {
  const fileInputRef = useRef(null);
  const [error, setError] = React.useState<string>("");

const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
setError("");
const selectedFile = e.target.files?.[0];

if (!selectedFile) {
  // User cancelled the dialog, do nothing so current file stays intact
  return;
}

  const sizeKB = selectedFile.size / 1024;
  if (sizeKB > maxSizeKB) {
    setError(`File size should not exceed ${maxSizeKB}KB.`);
    e.target.value = "";
    return;
  } else if (sizeKB < minsizeKB) {
    setError(`File size should be at least ${minsizeKB}KB.`);
    e.target.value = "";
    return;
  }

  onChange(e);  // Only called when selectedFile exists
};


const handleReuploadClick = () => {
  if (fileInputRef && fileInputRef.current) {
    (fileInputRef.current as HTMLInputElement).click();
  }
};

  // Determine displayed file name
  const fileName = file?.name || (fileUrl ? fileUrl.split("/").pop() : "");

  return (
    <div className={`${styles.inputWrapper} ${className}`}>
      <label className={styles.label}>{label}</label>

      {file || fileUrl ? (
        <div className={styles.uploadedFileBox}>
          <div className={styles.uploadedFileBoxleft}>
            <span>
              <Image src={photoframe} alt="photoframe" width={28} height={28} />
            </span>
            <p>
              <span className={styles.uploadedFileName}>{fileName}</span>
              {fileUrl && (
                <span className={styles.uploadedview}>
                  <button
                    type="button"
                    className={styles.viewButton}
                    onClick={() => window.open(fileUrl, "_blank")}
                    title="View file"
                  >
                    <Image src={viewIcon} alt="View" width={13} height={13} priority />
                    View
                  </button>
                </span>
              )}
            </p>
          </div>
          <div className={styles.uploadedFileBoxright}>
            <button
              type="button"
              className={styles.reuploadButton}
              onClick={handleReuploadClick}
            >
              <Image src={uploadwhite} alt="Upload" width={16} height={16} priority />
              Reupload
            </button>
          </div>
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
        ref={fileInputRef}
        accept={accept}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
    </div>
  );
};

export default UploadView;
