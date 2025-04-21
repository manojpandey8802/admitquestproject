"use client";
import styles from "../../applicationCart.module.scss";
import BackButton from "../../../../components/BackButton/BackButton";
import { useEffect, useState } from "react";
import arrowRightIcon from "../../../../../public/icons/collegeCardArrow.svg";
import Image from "next/image";
import couponInfo from "../../../../../public/icons/couponInfo.svg";
import { getCoupon } from "@/api/services/coupon";
import { useSession } from "next-auth/react";

interface Coupon {
  id: number;
  code: string;
  discount: number;
  type: string;
  min_amount: number;
  max_discount: number;
}

const Coupon = () => {
const [isOpen, setIsOpen] = useState(false);
const [coupons, setCoupons] = useState<Coupon[]>([]);
const { data: session} = useSession();


console.log(`coupons`, coupons);

  const handleCloseModal = () => {
    setIsOpen(false);
  };

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  useEffect(() => {
    const fetchCoupons = async () => {
      const response = await getCoupon(session?.accessToken || "");
      setCoupons(response.data);
      console.log(response);
    };
    fetchCoupons();
  }, [session?.accessToken]);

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
                {coupons.map((coupon) => (
                  <div className={styles.couponItem} key={coupon.id}>
                    <div className={styles.couponName}>
                      <label htmlFor={`coupon${coupon.id}`}>
                      <p className={styles.couponNameText}>
                        {coupon.code}
                        <Image
                          src={couponInfo}
                          alt="coupon info"
                          width={12}
                          height={12}
                          onClick={handleOpenModal}
                        />
                      </p>
                      <p className={styles.couponDescription}>{coupon.discount} off</p>
                    </label>
                  </div>
                  <input type="radio" id={`coupon${coupon.id}`} />
                </div>
                ))}
                
                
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
