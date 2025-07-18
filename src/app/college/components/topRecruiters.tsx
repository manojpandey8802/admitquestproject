import Image from "next/image";
import styles from "../collegePage.module.scss";

export interface Recruiter {
  name: string;
  logo: string;
}

export interface TopRecruitersProps {
  recruiters?: Recruiter[];
}

export default function TopRecruiters({ recruiters = [] }: TopRecruitersProps) {
  return (
    <>
      <div id={styles.topRecruitersWrapper}>
        <h2>Top Recruiters</h2>
        <div className={styles.topRecruitersParent}>
          {recruiters.length > 0 ? (
            recruiters.map((rec, idx) => (
              <div className={styles.topRecruitersDiv} key={idx}>
                <Image alt={rec.name} src={rec.logo} width={24} height={24} />
                {rec.name}
              </div>
            ))
          ) : (
            <div>No recruiters data available.</div>
          )}
        </div>
      </div>
    </>
  );
}
