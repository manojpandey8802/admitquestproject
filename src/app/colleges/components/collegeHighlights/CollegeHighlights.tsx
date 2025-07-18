import styles from "../collegeListing/CollegeListing.module.scss";

interface CollegeHighlightsProps {
  courseDisplayName: string;
  programsCount: string | null;
  facultyToStudentRatio?: number;
  feesMin?: string;
  feesMax?: number;
  feesAvg?: number;
  highestPackage?: string;
  roi?: string;
  averagePackage?: string;
}

export default function CollegeHighlights({
  courseDisplayName,
  programsCount,
  facultyToStudentRatio,
  feesMin,
  feesMax,
  feesAvg,
  highestPackage,
  roi,
  averagePackage,
}: CollegeHighlightsProps) {
  return (
    <>
      <div className={styles.collegeAdvanceDetails}>
        <div>
          <span>{courseDisplayName} Programs</span>
          <p>{programsCount} Programs</p>
        </div>
        <div>
          <span>Faculty Student Ratio</span>
          <p>{facultyToStudentRatio || "N/A"}</p>
        </div>
        <div>
          <span>Fees Range</span>
          {feesMin === "-" ? (
            <p>{feesAvg}</p>
          ) : (
            <p>
              {feesMin} - {feesMax}
            </p>
          )}
        </div>
        <div>
          <span>Highest Package</span>
          <p>₹{highestPackage} LPA</p>
        </div>
        <div>
          <span>ROI</span>
          <p>{roi}%</p>
        </div>
        <div>
          <span>Average Package</span>
          <p>₹{averagePackage} LPA</p>
        </div>
      </div>
    </>
  );
}