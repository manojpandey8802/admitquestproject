// app/desktop/layout.tsx
import "../styles/base/_reset.scss";
import "../styles/utils/_mixins.scss";
import { CourseProvider } from "@/context/CourseContext";
import Image from "next/image";
import horizontalLogo from "../../public/icons/horizontalLogo.svg";
import styles from "../styles/base/desktopMode.module.scss";
import { QRCodeSVG } from "qrcode.react";
import { StateProvider } from "@/context/StateContext";
import { Providers } from "./providers"; // Adjust path if needed
import { AddedCollegesProvider } from "@/context/AddedCollegesContext";

interface DesktopLayoutProps {
  children: React.ReactNode;
}

export default function DesktopLayout({ children }: DesktopLayoutProps) {
  return (
    <div className={styles.desktopMode}>
      <div className={styles.desktopLeftView}>
        <div className="topImageText">
          <Image
            src={horizontalLogo}
            alt="Admit Quest"
            width={200}
            height={50}
            priority
          />
          <p className={styles.homePara}>
            Navigate your college <br /> application journey with ease
          </p>
        </div>

        <div className="bottomScanner">
          <QRCodeSVG
            value={process.env.NEXT_PUBLIC_APP_BASE_URL || ''}
            size={80}
            level="H"
            includeMargin={true}
          />
          <span className={styles.homeSpan}>
            Scan this QR with your mobile device for better experience
          </span>
          <p className="copyright">Copyright © 2025 SET EDUCATION TECHNOLOGY PRIVATE LIMITED All rights reserved</p>
        </div>
      </div>

      <div className={styles.desktopModeBorder} id="desktopModeBorder">
        <Providers>
          <StateProvider>
            <AddedCollegesProvider>
              <CourseProvider>
                {children}
              </CourseProvider>
            </AddedCollegesProvider>
          </StateProvider>
        </Providers>
      </div>
    </div>
  );
}