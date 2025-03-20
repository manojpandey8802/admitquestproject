import Image from "next/image";
import booksImage from "../../../public/images/books.png";
import styles from "./homePage.module.scss";
import Link from "next/link";

const HomePage = () => {
  return (
    <>
      <div className={styles.HomePage}>
        <Image
          className={styles.booksImage}
          src={booksImage}
          alt="Books Images"
          height={398}
          priority
        />
        <div className={styles.BottomWrapper}>
          <Image
            src="./icons/admitQuestLogoWithText.svg"
            alt="Admit Quest Logo"
            width={108}
            height={80}
            priority
          />
          <p>Apply. Earn. Get Admitted.</p>
          <Link href='/onboarding' className={styles.findButton}>Find Colleges</Link>
          <button className={styles.alreadyRegister}>
            Already Registered?
          </button>
        </div>
      </div>
    </>
  );
};

export default HomePage;
