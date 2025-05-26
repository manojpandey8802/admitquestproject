import { poppins } from "@/ui/fonts";
import "../styles/base/_reset.scss";
import "../styles/utils/_mixins.scss";
import { CourseProvider } from "@/context/CourseContext";
import Image from "next/image";
import horizontalLogo from "../../public/icons/horizontalLogo.svg";
import styles from "../styles/base/desktopMode.module.scss";
import { QRCodeSVG } from "qrcode.react";
import { StateProvider } from "@/context/StateContext";
import { Providers } from "../app/providers";
import { AddedCollegesProvider } from "@/context/AddedCollegesContext";
import Analytics from "@/components/GoogleAnalytics";
import { createMetadata } from "@/components/SEO";
import Clarity from "@/components/Clarity";


const isProduction = process.env.NODE_ENV === 'production';

export const metadata = createMetadata({
  title: "AdmitQuest – Your College Admission Companion",
  description: "Start your journey to top colleges with AdmitQuest. Easy applications, smart recommendations, and more.",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {!isProduction && (
          <meta name="robots" content="noindex, nofollow" />
        )}
        <Clarity/>
      </head>
      <body className={`${poppins.className}`}>
        <Analytics />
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

          {/* Wrapping Providers and CourseProvider separately to avoid conflicts */}
          <div className={styles.desktopModeBorder}>
        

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
      </body>
    </html>
  );
}
