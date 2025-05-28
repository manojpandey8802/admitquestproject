import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.scss";
import collegeIcon from "../../../public/icons/collegeIcon.svg";
import singleApplication from "../../../public/icons/singleApplication.svg";
import secureIcon from "../../../public/icons/secure.svg";

export default function Footer() {
  return (
    <>
      <div id={styles.lowerActionSection}>
        <p className={styles.featurePara}>
          Navigate your college <br />
          application journey with <b>admitQuest</b>
        </p>

        <div className={styles.featureWrapper}>
          <p>
            <Image
              src={collegeIcon}
              alt="Feature Icon"
              width={12}
              height={12}
            />
            300+ Colleges
          </p>
          <p>
            <Image
              src={singleApplication}
              alt="Feature Icon"
              width={12}
              height={12}
            />
            Single Application
          </p>
          <p>
            <Image src={secureIcon} alt="Feature Icon" width={12} height={12} />
            100% Secured
          </p>
        </div>

        <Link href="/apply-now" className={styles.applyNowButton}>
          Get Started
        </Link>
      </div>

      <footer id={styles.footerContainer}>
        <div className={styles.container}>
          <div className={styles.admitQuestInfo}>
            <Link href="/" className={styles.logoLink}>
              <Image
                src="/icons/horizontalLogo.svg"
                alt="AdmitQuest Logo"
                width={160}
                height={48}
                priority
              />
            </Link>
            <p className={styles.description}>
            One Platform. Every College. Zero Stress. <br /><br />
            Admit Quest is a one-stop platform designed to streamline the college application process for students. <br /><br />
            © 2025 AdmitQuest AI
            </p>
          </div>

          <div className={styles.linksContainer}>
            <p>Site</p>
            <Link href="/articles" className={styles.footerLink}> Articles</Link>
            <Link href="/applications" className={styles.footerLink}> Application Form</Link>
          </div>

          <div className={styles.linksContainer}>
            <p>Support</p>
            <Link href="/aboutus" className={styles.footerLink}>About Us</Link>
            <Link href="/privacy" className={styles.footerLink}>Privacy  Policy</Link>
            <Link href="/terms" className={styles.footerLink}>Terms & Conditions</Link>
          </div>

          <Link href="/apply-now" className={styles.applyNowButton}>
            Get Started
          </Link>
        </div>
      </footer>
    </>
  );
}
