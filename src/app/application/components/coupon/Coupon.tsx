"use client";
import styles from "../../applicationCart.module.scss";
import BackButton from "../../../../components/BackButton/BackButton";
import { useState } from "react";
import arrowRightIcon from "../../../../../public/icons/collegeCardArrow.svg";
import Image from "next/image";
import couponInfo from "../../../../../public/icons/couponInfo.svg";
const Coupon = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleCloseModal = () => {
    setIsOpen(false);
  };

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  return (
    <>
      <div id={styles.couponWrapper} onClick={handleOpenModal}>
        <div className={styles.couponNameAndMoney}>
          <p>Save ₹350 with SCHOLARSHIP499</p>
          <button>
            View all Coupons
            <Image
              src={arrowRightIcon}
              alt="arrow right"
              width={20}
              height={20}
            />
          </button>
        </div>
        <button className={styles.couponCodeSelector}>Apply</button>
      </div>

      {isOpen && (
        <div id={styles.couponContainer} className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.topHeader}>
              <BackButton onClick={handleCloseModal} />
              <p>Coupons</p>
            </div>
            <div className={styles.couponInputBox}>
              <input type="text" placeholder="Coupon Code" />
              <button>Apply</button>
            </div>
            <div className={styles.couponListParent}>
              <p className={styles.couponListTitle}>Available Coupons</p>
              <div className={styles.couponListDiv}>
                <div className={styles.couponItem}>
                  <div className={styles.couponName}>
                    <label htmlFor="coupon1">
                      <p className={styles.couponNameText}>
                        SCHOLARSHIP499
                        <Image
                          src={couponInfo}
                          alt="coupon info"
                          width={12}
                          height={12}
                          onClick={handleOpenModal}
                        />
                      </p>
                      <p className={styles.couponDescription}>Flat Rs 499 off</p>
                    </label>
                  </div>
                  <input type="radio" id="coupon1" />
                </div>
                
              </div>
            </div>
            <div className={styles.couponApplyButton}>
              <button>Apply Coupon</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Coupon;
