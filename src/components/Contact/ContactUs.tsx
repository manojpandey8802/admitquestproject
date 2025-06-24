// components/Contact/ContactUs.tsx
import React from "react";
import styles from './contactUs.module.scss';
import Image from "next/image";
import { closeButtonIcon } from "@/constants/images";

interface ContactUsProps {
  isOpen: boolean;
  onClose: (val: boolean) => void;
}

const ContactUs: React.FC<ContactUsProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const handleClose = () => {
    onClose(false); // This will trigger modal close
  };
  if (!isOpen) return null;


  return (
    <div id={styles.ContactUswrapper}>
      <div className={styles.modalDiv}>
          <button className={styles.closeModalButton} onClick={handleClose}>
            <Image src={closeButtonIcon} alt="close" width={20} height={20} />
          </button>
          <div className={styles.DashTop}></div>
        <div className={styles.topwrap}></div>
          <div className={styles.content}>
            <h2>Need Help?</h2>
            <p>Get expert support for application issues and admission concerns.<br/>
            From 10:00AM to 7:00PM Everyday.</p>
            <a href="tel:+919871245199" className={styles.callNowBtn}>Call Now</a>
          </div>
        </div>
      </div>
    
  );
};

export default ContactUs;
