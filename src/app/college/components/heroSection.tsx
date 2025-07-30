"use client"
import Link from "next/link";
import Image from "next/image";
import styles from "../collegePage.module.scss";
import whiteStar from "../../../../public/icons/whiteStar.svg";
import googleIcon from "../../../../public/icons/googleIcon.svg";
import CollegeLogo from "@/components/LogoErrorHandle";
import BackIcon from "../../../../public/icons/backButton.svg";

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
  courseSlug?: string;
  stateSlug?: string;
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
  instituteImages,
  courseSlug,
  stateSlug,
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
          unoptimized
        />

        <div className={styles.absoluteContentDiv}>
          <div className={styles.topSection}>
            <Link href={`/colleges/${courseSlug}-${stateSlug}`} className={styles.backLink}><Image alt="" src={BackIcon} width={24} height={24} /></Link>
            <Link href="#galleryWrapper" className={styles.galleryLink}>
              <Image alt="" src={whiteStar} width={12} height={12} />
              {instituteImages.total_count} Photos
            </Link>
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
                  <p>Last date to apply {new Date(lastDateToApply).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</p>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
