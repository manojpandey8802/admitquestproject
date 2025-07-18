"use client"
import Image from "next/image";
import yellowStar from "../../../../public/icons/yellowStar.svg";
import styles from "../collegePage.module.scss";
import googleIcon from "../../../../public/icons/googleIcon.svg";
import ReactStars from 'react-stars';

export interface StudentRatioProps {
    ratingsData: Record<string, number | string>;
    reviewCount?: number;
    googleRating?: number;
    studentRating?: number;
  }

  export default function StudentRatio({
    ratingsData,
    reviewCount = 0,
    googleRating,
    studentRating,
  }: StudentRatioProps) {
    const ratingLabels = {
      admission_rating: "Admission",
      club_rating: "Club",
      course_rating: "Course",
      faculty_rating: "Faculty",
      hostel_rating: "Hostel",
      infrastructure_rating: "Infrastructure",
      placement_rating: "Placement",
    };

    console.log("njnscd",ratingsData)
  
    // Exclude unwanted keys
    const excludeKeys = ["id", "overall_rating", "total_rating_count", "status"];
    const filteredRatings = Object.entries(ratingsData)
      .filter(([key, value]) => ratingLabels[key as keyof typeof ratingLabels] && !excludeKeys.includes(key) && Number(value) !== 0);
  
    return (
      <div className={styles.studentRatioWrapper}>
        <h2>Student Rating</h2>
        <div className={styles.googleRatingDiv}>
          <div className={styles.studentRatingDiv}>
            <b>{studentRating}/5</b>
            <span>Based on {reviewCount} Student Review{reviewCount === 1 ? '' : 's'}</span>
          </div>
          {googleRating && (
            <div className={styles.googleRatingDivChild}>
              <span className={styles.googleRating}>
                <Image alt="" src={googleIcon} width={20} height={20} />
                {googleRating}
              </span>
              <ReactStars
                count={5}
                size={14}
                color2={'#ffd700'}
                value={studentRating}
                edit={false}
              />
            </div>
          )}
        </div>
  
        <div className={styles.typeOfRatingWrapper}>
          {filteredRatings.map(([key, value]) => (
            <div className={styles.typeOfRatingDiv} key={key}>
              <p>{ratingLabels[key as keyof typeof ratingLabels]}</p>
              <div className={styles.rating}>
                <Image alt="" src={yellowStar} width={12} height={12} />
                <progress value={Number(value) / 5} className={styles.progress} />
                <span>{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }