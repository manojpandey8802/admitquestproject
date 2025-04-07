import CollegeDetailsModal from '../collegeDetailsModal/CollegeDetailsModal';
import CollegeListing from '../collegeListing/CollegeListing';
import styles from './CollegesModal.module.scss';

interface CollegesModalProps {
  isOpen: boolean;
  onClose: () => void;
  stateName: string;
}

const CollegesModal = ({ isOpen, onClose, stateName }: CollegesModalProps) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose}>×</button>
        <h1 className={styles.selectedStateName}>
          {stateName}&apos;s <span>Best Colleges</span> for you
        </h1>
        <button className={styles.addStateButton}>+ Another State/UT</button>
        <CollegeListing/>
      </div>
      {/* <CollegeDetailsModal/> */}

    </div>
    
  );
};

export default CollegesModal; 