
import { SessionProvider } from "next-auth/react";
import SignupModal from "./SignupOtpModal";

export default function AuthSessionWrapper({ mobile, step, onClose }: any) {
  return (
    <SessionProvider>
      <SignupModal mobile={mobile} step={step} onClose={onClose} />
    </SessionProvider>
  );
}