"use client";
import { useParams } from 'next/navigation';
import CollegeListing from '../components/collegeListing/CollegeListing';
import styles from '../components/collegeListing/CollegeListing.module.scss';

const CollegesPage = () => {
  const { slug } = useParams();
  
  // Parse the slug to get course and state
  const stateName = (slug as string).split('-').map(part => 
    part.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  );

  return (
    <div id={styles.collegesPageWrapper}>
      <h1 className={styles.selectedStateName}>{stateName}&apos;s <span>Best Colleges</span> for you</h1>
      <button className={styles.addStateButton}>+ Another State/UT</button>
      <CollegeListing/>
    </div>
  );
};

export default CollegesPage;