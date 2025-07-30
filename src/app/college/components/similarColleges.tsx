import styles from "../collegePage.module.scss";
import Link from "next/link";
export default function SimilarColleges(){
    return(
        <>
        <div id={styles.similarCollegeWrapper}>
            <h2>Similar Colleges</h2>
            <div id={styles.similarCollegeParent}>
                <Link href="dv">
                    
                </Link>
            </div>
        </div>
        </>
    )
}