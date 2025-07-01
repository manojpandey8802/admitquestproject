import React, { useEffect, useState } from 'react';
import styles from "../postApp.module.scss";

interface ProgressBarProps {
  fields: (string | null | undefined)[];
  extraField?: File | null;
  includeExtraField?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ fields, extraField, includeExtraField }) => {

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculateProgress = () => {
      let total = fields.length;
      let filled = fields.filter(f => f && f.trim() !== '').length;

      if (includeExtraField) {
        total += 1;
        if (extraField) filled += 1;
      }

      return Math.round((filled / total) * 100);
    };

    setProgress(calculateProgress());
  }, [fields, extraField, includeExtraField]);
  return (
    <div className={styles.progressBarWrapper}>
      <div className={styles.progressBarTrack}>
        <div
          className={`${styles.progressBarFill} ${progress === 100 ? styles.complete : ''}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    
    </div>
  );
};

export default ProgressBar;
