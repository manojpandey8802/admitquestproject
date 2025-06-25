import {collegeCardTypes} from "../../colleges";
import styles from "../collegeListing/CollegeListing.module.scss";

export default function CollegeHighlights(highlightsData : collegeCardTypes){
    return(
        <>
        <div className={styles.collegeAdvanceDetails}>
          <div>
            <span>{highlightsData.course.display_name} Programs</span>
            <p>{highlightsData.programs.count} Programs</p>
          </div>
          <div>
            <span>Faculty Student Ratio</span>
            <p>{highlightsData.courseSummaries[0]?.faculty_to_student_ratio || "N/A"}</p>
          </div>
          <div>
            <span>Fees Range</span>
            {highlightsData.courseSummaries[0]?.fees_min === "-" ? (
              <p>{highlightsData.courseSummaries[0]?.fees_avg}</p>
            ) : (
              <p>
                {highlightsData.courseSummaries[0]?.fees_min} -
                {highlightsData.courseSummaries[0]?.fees_max}
              </p>
            )}
          </div>
          <div>
            <span>Highest Package</span>
            <p>₹{highlightsData.courseSummaries[0]?.highest_package} LPA</p>
          </div>
          <div>
            <span>ROI</span>
            <p>{highlightsData.courseSummaries[0]?.roi}%</p>
          </div>
          <div>
            <span>Average Package</span>
            <p>₹{highlightsData.courseSummaries[0]?.average_package} LPA</p>
          </div>
        </div>
        </>
    )
}