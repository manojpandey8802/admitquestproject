import styles from "../../applicationCart.module.scss";

const Summary = () => {
    return (
        <>
        <div id={styles.summaryWrapper}>
            <p>Summary</p>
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
                <div className={styles.summaryItem}>
                    <p>To Pay</p>
                    <span>₹1000 Fee</span>
                </div>
            </div>
        </div>
        </>
    )
}

export default Summary;