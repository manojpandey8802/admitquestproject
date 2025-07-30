import React from "react";
import Image from "next/image";
import styles from "./applicationFeeSection.module.scss";
import addApplicationIcon from "../../../../../public/icons/addApplication.svg";
import rightCheckIcon from "../../../../../public/icons/rightCheck.svg";
import infoIcon from "../../../../../public/icons/couponInfo.svg";
// import { ProgramSelectorProps } from "../programsSelector/ProgramSelector";

// Types for props
interface ApplicationFeeSectionProps {
  courseSummary: 
    {
      id: number;
      course_id: number;
      course_name: string;
      fees_min: string;
      fees_max: number;
      fees_avg: number;
      average_package: number;
      highest_package: number;
      last_date_to_apply: string;
      discount_amount: number;
      total_amount: number;
      final_amount: number;
      faculty_to_student_ratio: number;
      exam_ids: number;
      course: {
        duration: string;
        short_name: string;
      };
      roi: string;
    };
 // Should be typed more strictly
  isApplicationAdded: boolean;
  isAlreadyApplied: boolean;
  onAddApplication: () => void;
  onOpenAppliedModal?: () => void;
  renderProgramSelector?: () => React.ReactNode;
}

const ApplicationButton = ({
  icon,
  text,
  className,
  onClick,
  isApplied,
  onOpenAppliedModal,
}: {
  icon: string;
  text: string;
  className?: string;
  onClick?: () => void;
  isApplied?: boolean;
  onOpenAppliedModal?: () => void;
}) => {
  return (
    <div className={styles.applicationButtonWrapper}>
      <button className={className} onClick={onClick}>
        <Image
          alt="Application Button"
          src={icon}
          width={16}
          height={16}
          priority
        />
        {text}
      </button>
      {isApplied && (
        <span className={styles.appliedStatus}>
          Already applied earlier
          <Image
            onClick={onOpenAppliedModal}
            src={infoIcon}
            alt="Applied Successfully"
            width={14}
            height={14}
          />
        </span>
      )}
    </div>
  );
};

const ApplicationFeeSection: React.FC<ApplicationFeeSectionProps> = ({
  courseSummary,
  isApplicationAdded,
  isAlreadyApplied,
  onAddApplication,
  onOpenAppliedModal,
  renderProgramSelector,
}) => {
  // Render the correct button based on application state
  const renderApplicationButton = () => {
    if (isAlreadyApplied && isApplicationAdded) {
      return (
        <ApplicationButton
          icon={rightCheckIcon}
          text="Added to Form"
          className={styles.addedSuccessfully}
          isApplied={true}
          onOpenAppliedModal={onOpenAppliedModal}
        />
      );
    }
    if (isAlreadyApplied) {
      return (
        <ApplicationButton
          icon={addApplicationIcon}
          isApplied={true}
          text="Application Form"
          onClick={onAddApplication}
          onOpenAppliedModal={onOpenAppliedModal}
        />
      );
    }
    if (isApplicationAdded) {
      return (
        <ApplicationButton
          icon={rightCheckIcon}
          text="Added to Form"
          className={styles.addedSuccessfully}
        />
      );
    }
    return (
      <ApplicationButton
        icon={addApplicationIcon}
        text="Application Form"
        onClick={onAddApplication}
      />
    );
  };

  return (
    <div className={styles.collegeApplicationFeeWrap}>
      <div className={styles.collegeApplicationFee}>
        <span className={styles.spanText}>Application Fees</span>
        <p>
          &#8377;
          {courseSummary?.discount_amount == 0 ||
          courseSummary?.discount_amount == null ? (
            <>{Math.trunc(courseSummary?.total_amount || 0)}</>
          ) : (
            <>
              <del>{Math.trunc(courseSummary?.total_amount || 0)}</del>{" "}
              <span>
                {courseSummary?.final_amount == 0 ? (
                  "FREE"
                ) : (
                  <>
                    &#8377;{Math.trunc(courseSummary?.final_amount || 0)}
                  </>
                )}
              </span>
            </>
          )}
        </p>
      </div>
      {renderApplicationButton()}
      {renderProgramSelector && renderProgramSelector()}
    </div>
  );
};

export default ApplicationFeeSection; 