"use client"
// import Link from "next/link";
import Image from "next/image";
import styles from "../collegePage.module.scss";
import whiteStar from "../../../../public/icons/whiteStar.svg";
import googleIcon from "../../../../public/icons/googleIcon.svg";
import CollegeLogo from "@/components/LogoErrorHandle";

export interface CollegeHeroProps {
  name: string;
  cityName: string;
  stateName: string;
  image: string;
  googleRating?: number;
  nirfRank?: [{
    id: number;
    out_of: number;
    rank: number;
    ranking_body: string;
    year: number;
  }];
  lastDateToApply?: string;
  logo:string;
  instituteImages: {
    total_count:number;
    images:[{
      file_name: string
      id: number
      is_featured: number
      media_type: string
      status: string
      title: string
    }]
  }
}

export default function HeroSection({
  name,
  cityName,
  stateName,
  image,
  googleRating,
  nirfRank,
  lastDateToApply,
  logo,
  instituteImages
}: CollegeHeroProps) {
  return (
    <>
      <div id={styles.heroSectionWrapper}>
        <Image
          className={styles.heroImage}
          alt={name}
          src={image}
          height={200}
          width={200}
        />

        <div className={styles.absoluteContentDiv}>
          <div className={styles.topSection}>
            
            <span>
              <Image alt="" src={whiteStar} width={12} height={12} />
              {instituteImages.total_count} Photos
            </span>
          </div>

          <div className={styles.instituteDetailsDiv}>
            <div className={styles.imageDiv}>
                <CollegeLogo
                logo={logo}
                name={name}
                width={20}
                height={20}
              />
            </div>

            <div className={styles.collegeDetails}>
              <h1>{name}</h1>
              <span className={styles.location}>{`${cityName}, ${stateName}`}</span>

              <div className={styles.highlightSpanDiv}>
                {googleRating && (
                  <span className={styles.highlightSpan}>
                    <Image alt="" src={googleIcon} width={20} height={20} />
                    <b>{googleRating}</b>/5 Google Rating
                  </span>
                )}
                {nirfRank && nirfRank.length>0 &&(
                  <span className={styles.highlightSpan}>
                    <b>#{nirfRank[0].rank}</b>{nirfRank[0].ranking_body} Ranking
                  </span>
                )}
              </div>
              {lastDateToApply && (
                <span className={styles.lastDate}>
                  <p>Last date to apply {lastDateToApply}</p>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
