import { useState, useEffect } from "react";
import { getProfileDetails } from "@/api/services/auth";
import { FormState, UploadsState, UploadFile } from "@/ types/type";
import { useSession } from "next-auth/react";
import CONFIG from "@/config";



export const getFileObject = (fileValue: string | null): UploadFile => {
   if (!fileValue) return { file: null, fileUrl: "" };
  const isFullUrl = fileValue.startsWith("http");
  return {
    file: null,
    fileUrl: isFullUrl ? fileValue : `${CONFIG.imageBaseUrl}/${fileValue}`,
  };
};


export function isBasicDetailsFilled(profileForm: FormState, uploadedFiles: UploadsState) {
  return (
    !!profileForm.complete_address &&
    !!profileForm.pin_code &&
    !!profileForm.state_id &&
    !!profileForm.city_id &&
    !!profileForm.guardian_type &&
    !!profileForm.guardian_name &&
    !!profileForm.guardian_mobile &&
    !!profileForm.guardian_occupation &&
    (!profileForm.has_domicile ||
      !!uploadedFiles.domicile_certificate.file ||
      !!uploadedFiles.domicile_certificate.fileUrl)
  );
}

export function isIdentityDocsFilled(profileForm: FormState, uploadedFiles: UploadsState) {
  return (
    !!profileForm.selectdocument &&
    !!profileForm.category &&
    (!!uploadedFiles.passport_photo.file || !!uploadedFiles.passport_photo.fileUrl) &&
    (!!uploadedFiles.id_proof_front.file || !!uploadedFiles.id_proof_front.fileUrl) &&
    (!!uploadedFiles.id_proof_back.file || !!uploadedFiles.id_proof_back.fileUrl)
  );
}



export function isEducationalDocsFilled(uploadedFiles: UploadsState) {
  return (
    (!!uploadedFiles.marksheet_10.file || !!uploadedFiles.marksheet_10.fileUrl) &&
    (!!uploadedFiles.marksheet_12.file || !!uploadedFiles.marksheet_12.fileUrl)
  );
}

export const useGetProfileDetails = () => {
  const [profileForm, setProfileForm] = useState<FormState | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<UploadsState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { data: session } = useSession();
  const [error, setError] = useState<string | null>(null);
  const token = session?.accessToken ?? "";


  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) return;

    try {
  const response = await getProfileDetails(token);

  

  if (!response) {
    setLoading(false);
    setError("No profile data found.");
    return;
  }

 const data = response; // directly assign


  const filledForm: FormState = {
    complete_address: data.complete_address ?? "",
    pin_code: data.pin_code ?? "",
    city_id: data.city_id ?? null,
    state_id: data.state_id ?? null,
    has_domicile: data.has_domicile ?? false,
    guardian_type: data.guardian_type ?? "",
    guardian_name: data.guardian_name ?? "",
    guardian_mobile: data.guardian_mobile ?? "",
    guardian_occupation: data.guardian_occupation ?? "",
    selectdocument: data.proof_type ?? "",
    category: data.category ?? "",
  };

  const filledUploads: UploadsState = {
    domicile_certificate: getFileObject(data.domicile_certificate),
    passport_photo: getFileObject(data.passport_photo),
    id_proof_front: getFileObject(data.id_proof_front),
    id_proof_back: getFileObject(data.id_proof_back),
    category_certificate: getFileObject(data.category_certificate),
    marksheet_10: getFileObject(data.marksheet_10),
    marksheet_12: getFileObject(data.marksheet_12),
    ug_document: getFileObject(data.ug_document),
    pg_document: getFileObject(data.pg_document),
    signature_document: getFileObject(data.signature),
  };

  setProfileForm(filledForm);
  setUploadedFiles(filledUploads);
} catch (err: unknown) {
  if (err && typeof err === "object" && "message" in err) {
    setError((err as { message?: string }).message || "Something went wrong.");
  } else {
    setError("Something went wrong.");
  }
} finally {
  setLoading(false);
}

    };

    fetchProfile();
  }, [token]);

 return { profileForm, uploadedFiles, loading, error };
};

// Returns only the required fields for basic details
