"use client";
import styles from "../../applicationCart.module.scss";
import BackButton from "../../../../components/BackButton/BackButton";
import { useEffect, useState } from "react";
import arrowRightIcon from "../../../../../public/icons/collegeCardArrow.svg";
import Image from "next/image";
import { getCoupon, applyCoupon, removeCoupon } from "@/api/services/coupon";
import { useSession } from "next-auth/react";
import { useApplications } from "@/hooks/useApplications";
import greenCheck from "../../../../../public/icons/greenCheck.svg";
import couponInfo from "../../../../../public/icons/warningIcon.svg";
import Toaster from "../../../../components/toaster/Toaster";
interface Coupon {
  id: number;
  code: string;
  discount: number;
  type: string;
  min_amount: number;
  max_discount: number;
  type_discount: string;
  capping: number;
}

const Coupon = ({ onUpdate }: { onUpdate: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const { data: session } = useSession();
  const { applicationsData, refetch } = useApplications(
    session?.accessToken || ""
  );
  const [activeCoupon, setActiveCoupon] = useState<string | null>(null);
  const [selectedCoupon, setSelectedCoupon] = useState<string>("");
  const [showToaster, setShowToaster] = useState(false);
  const [toasterMessage, setToasterMessage] = useState({
    text: "",
    spanText: "",
    isError: false,
  });
  const [instituteIds, setInstituteIds] = useState<number[]>([]);


  const handleCloseModal = () => {
    setIsOpen(false);
  };

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  useEffect(() => {
    setInstituteIds(
      applicationsData?.applications?.map((item) => item.institute_id) || []
    )
  },[applicationsData]);

  useEffect(() => {
    const fetchCoupons = async () => {
      if (instituteIds.length > 0) { // Wait until instituteIds is populated
        const response = await getCoupon(session?.accessToken || "", instituteIds);
        setCoupons(response.data);
      }
    };
    fetchCoupons();
  }, [session?.accessToken, instituteIds]);

  const handleApplyCoupon = async (couponCode: string) => {
    try {
      const response = await applyCoupon(
        session?.accessToken || "",
        couponCode
      );
      if (response.data.cart.coupon_id) {
        setToasterMessage({
          text: "Coupon Applied",
          spanText: `${response.data.cart.coupon?.code} applied successfully`,
          isError: false,
        });
        setShowToaster(true);
      }
      onUpdate();
      await refetch();
      setIsOpen(false);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setToasterMessage({
          text: "Error",
          spanText: error.message || "Failed to apply coupon",
          isError: true,
        });
        setShowToaster(true);
      }
    }
  };

  const handleRemoveCoupon = async () => {
    try {
      await removeCoupon(session?.accessToken || "");
      onUpdate();
      await refetch();
      setToasterMessage({
        text: "Success",
        spanText: "Coupon removed successfully",
        isError: false,
      });
      setShowToaster(true);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setToasterMessage({
          text: "Error",
          spanText: error.message || "Failed to remove coupon",
          isError: true,
        });
        setShowToaster(true);
      }
    }
  };

  useEffect(() => {
    if (applicationsData) {
      setActiveCoupon(applicationsData.cart.coupon_id);
    }
  }, [applicationsData]);

  return (
    <>
      <div id={styles.couponWrapper}>
        {coupons && coupons.length > 0 ? (
          <>
            {applicationsData?.cart.coupon_id ? (
              <>
                <div className={styles.couponNameAndMoney}>
                  <p className={styles.appliedCouponName}>
                  {applicationsData?.cart.coupon.code}
                  <Image
                    src={greenCheck}
                    alt="green check"
                    width={12}
                    height={12}
                  />
                  </p>
                  <button onClick={handleOpenModal}>
                    View all Coupons
                    <Image
                      src={arrowRightIcon}
                      alt="arrow right"
                      width={20}
                      height={20}
                    />
                  </button>
                </div>
                <button
                  className={styles.couponCodeSelector}
                  onClick={() => handleRemoveCoupon()}
                >
                  Remove
                </button>
              </>
            ) : (
              <>
                <div className={styles.couponNameAndMoney}>
                  {coupons[0]?.type_discount === "percentage" ? (
                    <p>
                      Save {Math.trunc(coupons[0]?.discount)}% with {coupons[0]?.code}
                    </p>
                  ) : (
                    <p>
                      Save ₹{coupons[0]?.discount} with {coupons[0]?.code}
                    </p>
                  )}
                  <button onClick={handleOpenModal}>
                    View all Coupons
                    <Image
                      src={arrowRightIcon}
                      alt="arrow right"
                      width={20}
                      height={20}
                    />
                  </button>
                </div>
                <button
                  className={styles.couponCodeSelector}
                  onClick={() => handleApplyCoupon(coupons[0]?.code || "")}
                >
                  Apply
                </button>
              </>
            )}
          </>
        ) : (
          <>
            <p>Have a Coupon?</p>
            <button
              className={styles.couponCodeSelector}
              onClick={handleOpenModal}
            >
              View Coupons
            </button>
          </>
        )}
      </div>

      {isOpen && (
        <div id={styles.couponContainer} className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.topHeader}>
              <BackButton onClick={handleCloseModal} />
              <p>Coupons</p>
            </div>
            <div className={styles.couponInputBox}>
              <input type="text" placeholder="Coupon Code" id="couponInput" />
              <button
                onClick={() =>
                  handleApplyCoupon(
                    (
                      document.getElementById(
                        "couponInput"
                      ) as HTMLInputElement
                    )?.value || ""
                  )
                }
              >
                Apply
              </button>
            </div>
            <div className={styles.couponListParent}>
              <p className={styles.couponListTitle}>Available Coupons</p>
              <div className={styles.couponListDiv}>
                {coupons.map((coupon) => (
                  console.log(coupon),
                  <div className={styles.couponItem} key={coupon.id}>
                    <label htmlFor={`coupon${coupon.id}`}>
                      <p
                        className={`${styles.couponNameText} ${
                          activeCoupon == String(coupon.id)
                            ? styles.couponApplied
                            : ""
                        }`}
                      >
                        {coupon.code}
                      </p>
                      {coupon.type_discount === "percentage" ? (
                        <p className={styles.couponDescription}>
                          {Math.trunc(coupon.discount)}% off up to ₹{coupon.capping}
                        </p>
                      ) : (
                        <p className={styles.couponDescription}>
                          {coupon.type_discount} ₹{coupon.discount} off
                        </p>
                      )}
                    </label>

                    {activeCoupon == String(coupon.id) ? (
                      <p className={styles.couponApplied}>
                        <Image
                          src={greenCheck}
                          alt="green check"
                          width={14}
                          height={14}
                        />
                        Applied
                      </p>
                    ) : (
                      <input
                        type="radio"
                        id={`coupon${coupon.id}`}
                        name="coupon"
                        value={coupon.code}
                        onChange={(e) => setSelectedCoupon(e.target.value)}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.couponApplyButton}>
              <button onClick={() => handleApplyCoupon(selectedCoupon)}>
                Apply Coupon
              </button>
            </div>
          </div>
        </div>
      )}

      <Toaster
        showToaster={showToaster}
        image={toasterMessage.isError ? couponInfo : greenCheck}
        text={toasterMessage.text}
        spanText={toasterMessage.spanText}
        onClose={() => setShowToaster(false)}
      />
    </>
  );
};

export default Coupon;
