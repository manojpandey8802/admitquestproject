import styles from "./ArticleListing.module.scss";
import ArticleDivs from "./components/ArticleDiv/ArticleDivs";

export default function ArticleListing() {
  return (
    <>
      <div className={styles.articleListingPageWarapper}>
        <div className={styles.headingPara}>
          <h1>Articles</h1>
          <p className={styles.articleInfoPara}>
            Your go-to hub for college admissions insights, scholarships, and
            eligibility criteria.. Stay informed with the latest updates and
            make smarter application decisions!{" "}
          </p>
        </div>

        <div className={styles.articleListingWrapper}>
          <div className={styles.highlightedArticle}>
            <ArticleDivs smallView={false}/>
          </div>

          <div className={styles.normalArticleListingDiv}>
          <ArticleDivs smallView={false}/>
          <ArticleDivs smallView={false}/>

          </div>
        </div>
      </div>
    </>
  );
}
