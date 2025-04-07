import Image from "next/image";
import styles from "../collegeListing/CollegeListing.module.scss";
import addApplicationIcon from "../../../../../public/icons/addApplication.svg";
import closeButtonIcon from "../../../../../public/icons/closeButton.svg"

const CollegeDetailsModal = () => {
    return (
        <>
            <div id={styles.collegeDetailsModalWrapper}>
                <button>
                    <Image
                    alt="Close"
                    src={closeButtonIcon}
                    width={24}
                    height={24}
                    />
                </button>
                <div className={styles.collegeDetailsModalDiv}>
                    <div className={styles.collegeBasicDetails}>
                        <Image
                        alt="College Logo"
                        src="./images/pager.svg"
                        width={64}
                        height={64}
                        priority
                        />
                        <div className={styles.collegeNameLocation}>
                        <p>Lovely Professional University</p>
                        <span className={styles.collegeLocation}>Jalandhar</span>
                        </div>
                        <div className={styles.ratingAndNirf}>
                        <span>
                            <Image
                            src="/icons/googleIcon.svg"
                            alt=""
                            width={14}
                            height={14}
                            />
                            <b>4.5</b>/5 Google Rating
                        </span>
                        <span>
                            <b>#43</b>NIRF Ranking
                        </span>
                        </div>
                    </div>

                    <div className={styles.collegeFeatureDetails}>
                        <span>Scholarships</span>
                        <span>AC Hostels</span>
                        <span className={styles.varified}>Best Labs</span>
                        <span>Top Faculties</span>
                        <span>Best Annual Fest</span>
                        <span className={styles.varified}>More</span>
                    </div>

                    <div className={styles.collegeAdvanceDetails}>
                        <div>
                            <span>BTech Programs</span>
                            <p>7 Programs</p>
                        </div>
                        <div>
                            <span>Faculty Student Ratio</span>
                            <p>7 Programs</p>
                        </div>
                        <div>
                            <span>Fees Range</span>
                            <p>7 Programs</p>
                        </div>
                    </div>

                    <div className={styles.collegeApplicationFeeWrap}>
                        <div className={styles.collegeApplicationFee}>
                               <span className={styles.spanText}>Application Fees</span> 
                               <p>&#8377;<del>1220</del> <span>&#8377;220</span></p>
                        </div>
                        <button>
                            <Image
                            alt="Application Button"
                            src={addApplicationIcon}
                            width={16}
                            height={16}/>
                            Application Form
                            </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CollegeDetailsModal;