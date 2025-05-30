"use client";
import styles from "./HowthisWork.module.scss";
import Image from "next/image";
import { closeButtonIcon } from "@/constants/images";

interface HowItPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HowthisWork({ isOpen, onClose }: HowItPopupProps) {
  if (!isOpen) return null;

  return (
    <div id={styles.howThisWorkModal}>
      <div className={styles.modalDiv}>
        <button className={styles.closeModalButton} onClick={onClose}>
          <Image src={closeButtonIcon} alt="close" width={20} height={20} />
        </button>
        <div className={styles.howThisWorkDiv}>
          <h2>How admitQuest works?</h2>
          <p className={styles.howThisWorkText}>
            AdmitQuest simplifies your college applications by letting you apply to multiple programs for multiple colleges in one go — faster, smarter, and at a lower cost.
          </p>
          <div className={styles.faqListDiv}>
            <ul className={styles.faqList}>
              <li>
                <strong>Explore Colleges & Programs <br /></strong> <span>Browse through a curated list of colleges for your preferred courses across different states.</span>
              <p className={styles.stepsCount}>1</p>
              </li>
              <li>
                <strong>Add to Application Form<br /></strong> <span>Once you&apos;ve selected your college and its programs offered, add the college to your application form. You can repeat this for multiple colleges across different states.</span>
              <p className={styles.stepsCount}>2</p>
              </li>
              <li>
                <strong>Submit your Application <br /></strong> <span>Fill a single form that covers all selected programs and colleges and submit one consolidated payment for the application form.</span>
              <p className={styles.stepsCount}>3</p>
              </li>
              <li>
                <strong>Upload Required Documents <br /></strong> <span>Once payment is done, securely upload your academic documents, ID proof, and other required files. Each college will receive the necessary documents from one place.</span>
              <p className={styles.stepsCount}>4</p>
              </li>
              <li>
                <strong>Counsellor will Connect<br /></strong> <span>Once your application is submitted, an AdmitQuest counselor will connect with you.</span>
              <p className={styles.stepsCount}>5</p>
              </li>
            </ul>
          </div>
          <div className={styles.callHelperDiv}>
            <p>Still facing any issue? Call us now!</p>
            <a href="tel:+919870183660">Call Now</a>
          </div>
        </div>
      </div>
    </div>
  );
}
