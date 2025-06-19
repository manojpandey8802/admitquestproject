import Image from "next/image";
import styles from "../collegePage.module.scss";
import demoImage from "../../../../public/images/books.png";

export default function Gallery() {
  return (
    <>
      <div id={styles.galleryWrapper}>
        <h2>Gallery</h2>
        <div className={styles.galleryParent}>
          <Image alt="" src={demoImage} width={249} height={186} />
          <Image alt="" src={demoImage} width={249} height={186} />
          <Image alt="" src={demoImage} width={249} height={186} />
        </div>
      </div>
    </>
  );
}
