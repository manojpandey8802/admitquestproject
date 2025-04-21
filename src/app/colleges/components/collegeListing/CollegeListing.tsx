"use client";
import styles from "./CollegeListing.module.scss";
import Image from "next/image";
import { useState } from "react";
import CollegeDetailsModal from "../collegeDetailsModal/CollegeDetailsModal";
import { instituteTypes } from "@/app/colleges/colleges";

interface PaginationTypes {
  currentPage: number;
  limit: number;
  total: number;
  totalPages: number;
}

const CollegeListing = ({
  instituteList,
  pagination,
}: {
  instituteList: instituteTypes[];
  pagination: PaginationTypes;
}) => {
  const [selectedInstituteId, setSelectedInstituteId] = useState<number | null>(
    null
  );

  return (
    <>
      <div id={styles.collegeListingWrapper}>
        <div className={styles.totalCollegeCount}>
          <span>
            Colleges {(pagination.currentPage - 1) * 6 + 1}-
            {Math.min(pagination.currentPage * 6, pagination.total)} out of{" "}
            {pagination.total}
          </span>
        </div>

        <div className={styles.collegeListingParent}>
          {instituteList.map((institute) => (
            <div
              className={`${styles.collegeListingDiv} ${
                institute.courseSummaries[0].last_date_to_apply !== null
                  ? styles.lastDateHighlight
                  : ""
              }`}
              key={institute.id}
              onClick={() => setSelectedInstituteId(institute.id)}
            >
              <div className={styles.collegeDetails}>
                <Image
                  className={styles.collegeLogo}
                  src={institute.logo}
                  alt={institute.name}
                  width={32}
                  height={32}
                />
                <div>
                  <h3 className={styles.collegeName}>{institute.name}</h3>
                  <p className={styles.collegeLocation}>
                    {institute.city_name.name}
                  </p>
                  <div className={styles.collegeRatingandNirf}>
                    {institute.google_rating !== null && (
                      <span>
                        <b>{institute.google_rating}</b>/5
                        <Image
                          src="/icons/googleIcon.svg"
                          alt=""
                          width={14}
                          height={14}
                        />
                      </span>
                    )}

                    {institute.institute_rank !== null &&
                      institute.institute_rank.length > 0 && (
                        <span>
                          <b>#{institute.institute_rank[0].rank}</b>&nbsp;
                          {institute.institute_rank[0].ranking_body}
                        </span>
                      )}
                  </div>
                </div>
              </div>
              <Image
                src="/icons/collegeCardArrow.svg"
                alt=""
                width={16}
                height={24}
              />
              {institute.courseSummaries[0].last_date_to_apply !== null && (
                <p className={styles.lastDate}>Last date to apply {new Date(institute.courseSummaries[0].last_date_to_apply).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <CollegeDetailsModal
        instituteId={selectedInstituteId}
        onClose={() => setSelectedInstituteId(null)}
      />
    </>
  );
};

export default CollegeListing;
