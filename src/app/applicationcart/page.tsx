import Link from "next/link";
import Image from "next/image";
import styles from "./applicationCart.module.scss";
import helpIcon from "../../../public/images/helpImage.svg";
import Cart from "./components/cart/cart";
const ApplicationCart = () => {
  return (
    <>
      <div className={styles.topHeader}>
        <div className={styles.applicationCartHeader}>
          <Link href="/start-application" className="backButton">
            <Image
              src="./icons/backButton.svg"
              alt="Back to Course page"
              width={24}
              height={24}
            />
          </Link>
          <span>Application Form</span>
        </div>

        <Link className={styles.userLogin} href="/login">
          <Image
            src={helpIcon}
            alt="user Icon"
            width={58}
            height={24}
            priority
          />
        </Link>
      </div>
      <div id={styles.applicationCartWrapper}>
      <Cart />
     </div>
      
    </>
  );
};

export default ApplicationCart;
