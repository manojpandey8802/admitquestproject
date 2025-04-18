import styles from "../../applicationCart.module.scss";
import Link from "next/link";
import { Data } from "@/types/application";

const Summary = ({applicationsData}: {applicationsData: Data}) => {
    console.log(`applicationsCart`, applicationsData.cart)
    const cartData = applicationsData.cart;
    return (
        <>
        <div id={styles.summaryWrapper}>
            <p className={styles.summaryTitle}>Summary</p>
            <div className={styles.summaryItemDiv}>
                <div className={styles.summaryItem}>
                    <p>Forms Total</p>
                    <span>₹{cartData.total_amount}</span>
                </div>
                <div className={styles.summaryItem}>
                    <p>Discount </p>
                    <span>-₹{cartData.total_discount_amount}</span>
                </div>
                
                <div className={styles.summaryItem}>
                    <p>GST + CAF Fees</p>
                    <span>₹{cartData.gst_amount}</span>
                </div>
                <div className={styles.summaryItem}>
                    <p>Platform Fees</p>
                    <span>
                        {cartData.total_platform_fees === 0 ? (
                            <>
                            <del>₹{cartData.platform_fees}</del> Free
                            </>
                        ): (
                            <>
                            ₹{cartData.platform_fees} 
                            </>
                        )}
                    </span>
                        
                </div>
                <div className={`${styles.summaryItem} ${styles.summaryItemToPay}`}>
                    <p>To Pay</p>
                    <span>₹{cartData.final_amount}</span>
                </div>
            </div>
            <p className={styles.summaryTerms}>By proceeding, you agree to our <Link href="/terms">Terms & Conditions</Link></p>
        </div>
        </>
    )
}

export default Summary;