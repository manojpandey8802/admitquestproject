import Link from "next/link";
import Image from "next/image";
import grayArrow from "../../../../../public/icons/grayArrow.svg";
import fireIocn from "../../../../../public/icons/fireIcon.svg";
import styles from "../../ArticleListing.module.scss";
import ArticleImage from "./ArticleImage";
import articleDefaultImage from "../../../../../public/images/articleDefault.svg";


const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();
  
  // Add ordinal suffix to day
  const ordinal = (day: number) => {
    if (day > 3 && day < 21) return day + 'th';
    switch (day % 10) {
      case 1: return day + 'st';
      case 2: return day + 'nd';
      case 3: return day + 'rd';
      default: return day + 'th';
    }
  };

  return `${ordinal(day)} ${month} ${year}`;
};

interface Article {
  id: string;
  slug: string;
  link_type: string;
  updated_at: string;
  featured_image: string;
  isAdmissionAlert?: boolean;
  name: string;
  short_name: string;
  meta_title: string;
  course : {
    id: number;
    name: string;
  }
}

interface articleListingTypes {
  smallView: boolean;
  articles?: Article[];
}

export default function ArticleDivs({ smallView, articles }: articleListingTypes) {
    if (!articles) {
        return null;
    }

    return articles.map((article) => {
        return (
            <Link key={article.id} href={`/articles/${article.slug}`} className={`${styles.articleDataDiv} ${smallView ? styles.smallWidthDivs : ''}`}>
              <div className={styles.imgAndTitleDiv}>
              <ArticleImage
              src={article.featured_image || articleDefaultImage}
              alt={article.short_name}
              width={240}
              height={160}
              className={styles.articleImage}
            />
                  <div className={styles.articleInfo}>
                    <span>College admission</span>
                    <p>{article.name}</p>
                    <span>{formatDate(article.updated_at)}</span>
                  </div>
                  </div>
                  <Image
                    src={grayArrow}
                    alt="Article Image"
                    width={16}
                    height={24}
                    className={styles.articleArrow}
                  />

                  {article.course != null && (
                    <div className={styles.admissionAlert}>
                      <Image
                        src={fireIocn}
                        alt="Article Image"
                        width={16}
                        height={16}
                        className={styles.articleArrow}
                      />
                      <p>Admission Alert</p>
                    </div>
                  )}
                </Link>
        );
    });
}