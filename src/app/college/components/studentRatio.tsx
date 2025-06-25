"use client"
import Image from "next/image";
import yellowStar from "../../../../public/icons/yellowStar.svg";
import styles from "../collegePage.module.scss";
import googleIcon from "../../../../public/icons/googleIcon.svg";
import ReactStars from 'react-stars';


export default function StudentRatio(){
    return(
        <>
        <div className={styles.studentRatioWrapper}>
            <h2>Student Rating</h2>
            <div className={styles.googleRatingDiv}>
                <div className={styles.studentRatingDiv}>
                    <b>4.5/5</b>
                    <span>Based on Student Review</span>
                </div>
                <div className={styles.googleRatingDivChild}>
                    <span className={styles.googleRating}>
                    <Image
                        alt=""
                        src={googleIcon}
                        width={20}
                        height={20}
                        />
                        4.7
                    </span>
                    <ReactStars
                        count={5}
                        size={14}
                        color2={'#ffd700'}
                        value={3.7}   // Set your default value here
                        edit={false}
                        />

                </div>
            </div>

            <div className={styles.typeOfRatingWrapper}>
                <div className={styles.typeOfRatingDiv}>
                    <p>Placement</p>
                    <div className={styles.rating}>
                    <Image
                        alt=""
                        src={yellowStar}
                        width={12}
                        height={12}
                        />
                        <progress value={0.5} className={styles.progress}/>
                        <span>4.5</span>
                    </div>
                </div>
                
                <div className={styles.typeOfRatingDiv}>
                    <p>Placement</p>
                    <div className={styles.rating}>
                    <Image
                        alt=""
                        src={yellowStar}
                        width={12}
                        height={12}
                        />
                        <progress value={0.5} className={styles.progress}/>
                        <span>4.5</span>
                    </div>
                </div>
                <div className={styles.typeOfRatingDiv}>
                    <p>Placement</p>
                    <div className={styles.rating}>
                    <Image
                        alt=""
                        src={yellowStar}
                        width={12}
                        height={12}
                        />
                        <progress value={0.5} className={styles.progress}/>
                        <span>4.5</span>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}