import Image from "next/image";
import booksImage from "../../../public/books.png";
import styles from "../../../styles/components/homePage.module.scss";

const HomePage = (props:any) => {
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
            src="./admitQuestLogoWithText.svg"
            alt="Admit Quest Logo"
            width={108}
            height={80}
            priority
          />
          <p>Apply. Earn. Get Admitted.</p>
          <button className={styles.findButton} onClick={props.onFindCollegesClick}>Find Colleges</button>

          <button className={styles.alreadyRegister}>
            Already Registered?
          </button>
        </div>
      </div>
    </>
  );
};

export default HomePage;
