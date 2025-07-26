import Image from "next/image";
import styles from "../collegePage.module.scss";


export interface TopRecruitersProps {
  institute_recruiters:[{
    recruiter_id: number;
    recruiter:{
      icon: string;
      id:number;
      name:string;
    }
  }]
}


export default function TopRecruiters({ institute_recruiters }: TopRecruitersProps) {
  return (
    <>
      <div id={styles.topRecruitersWrapper}>
        <h2>Top Recruiters</h2>
        <div className={styles.topRecruitersParent}>
          {institute_recruiters.map((rec, idx) => (
              <div className={styles.topRecruitersDiv} key={idx}>
                <Image alt={rec.recruiter.name} src={rec.recruiter.icon} width={24} height={24} />
                <p>{rec.recruiter.name}</p>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}
