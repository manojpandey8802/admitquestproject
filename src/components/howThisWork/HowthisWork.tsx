"use client";
import { useState } from "react";
import styles from "./HowthisWork.module.scss";
import Image from "next/image";
import { closeButtonIcon } from "@/constants/images";

export default function HowthisWork() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <button onClick={openModal}>How it works</button>
      {isModalOpen && (
        <div id={styles.howThisWorkModal}>
          <div className={styles.modalDiv}>
            <button className={styles.closeModalButton} onClick={handleClose}>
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
                  </li>
                  <li>
                  <strong>Add to Application Form<br /></strong> <span>Once you've selected your college and it's programs offered, add the college to your application form. You can repeat this for multiple colleges across different states.</span>
                  </li>
                  <li>
                  <strong>Submit your Application <br /></strong> <span>Fill a single form that covers all selected programs and colleges and submit one consolidated payment for the application form.</span>
                  </li>

                  <li>
                  <strong>Upload Required Documents <br /></strong> <span>Once payment is done, securely upload your academic documents, ID proof, and other required files. Each college will receive the necessary documents from one place.</span>
                  </li>
                  <li>
                  <strong>Counsellor will Connect<br /></strong> <span>Once your application is submitted, an AdmitQuest counselor will connect with you</span>
                  </li>
                  
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
