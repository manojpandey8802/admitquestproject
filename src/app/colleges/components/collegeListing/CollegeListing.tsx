import styles from "./CollegeListing.module.scss";
import Image from "next/image";

const CollegeListing = () => {
    return (<>
        <div id={styles.collegeListingWrapper}>
            <div className="totalCollegeCound">
                <img src="" alt="" />
                <span>Showing 6/28 Colleges</span>
            </div>
        </div>
    </>)
}

export default CollegeListing;