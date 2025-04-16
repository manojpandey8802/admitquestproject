import styles from "../../applicationCart.module.scss";
import Link from "next/link";

const Summary = () => {
    return (
        <>
        <div id={styles.summaryWrapper}>
            <p className={styles.summaryTitle}>Summary</p>
            <div className={styles.summaryItemDiv}>
                <div className={styles.summaryItem}>
                    <p>Forms Total</p>
                    <span>₹1000</span>
                </div>
                <div className={styles.summaryItem}>
                    <p>Discount </p>
                    <span>-₹1250</span>
                </div>
                
                <div className={styles.summaryItem}>
                    <p>GST + CAF Fees</p>
                    <span>₹1000</span>
                </div>
                <div className={styles.summaryItem}>
                    <p>Platform Fees</p>
                    <span>₹1000 Fee</span>
                </div>
                <div className={`${styles.summaryItem} ${styles.summaryItemToPay}`}>
                    <p>To Pay</p>
                    <span>₹1000 Fee</span>
                </div>
            </div>
            <p className={styles.summaryTerms}>By proceeding, you agree to our <Link href="/terms">Terms & Conditions</Link></p>
        </div>
        </>
    )
}

export default Summary;