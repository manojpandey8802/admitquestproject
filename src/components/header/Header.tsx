import Image from "next/image";
import Link from "next/link";
import AQlogo from "../../../public/icons/horizontalLogo.svg"
import styles from "./Header.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Image
          src={AQlogo}
          alt="AdmitQuest Logo"
          width={160}
          height={48}
          priority
        />
        <Link href="/" className={styles.headerLink}>Apply Now</Link>
      </div>
    </header>
  );
}
