import styles from "./ArticleListing.module.scss";
import ArticleDivs from "./components/ArticleDiv/ArticleDivs";
import { getArticlesListing } from "../../api/services/articles";
import breadCrumbIcon from "../../../public/icons/breadcrumbArrow.svg";
import Image from "next/image";
import Link from "next/link";

export default async function ArticleListing({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const currentPage = Number(resolvedSearchParams.page) || 1;
  const articles = await getArticlesListing(currentPage);

  
  const { data, pagination } = articles;
  const { totalPages, currentPage: page } = pagination;

  return (
    <>
      <div className={styles.articleListingPageWarapper}>

      <div
        className="common_breadcrumb"
        itemScope
        itemType="http://schema.org/BreadcrumbList"
      >
        <span
          className="firstSpan"
          itemProp="itemListElement"
          itemScope
          itemType="http://schema.org/ListItem"
        >
          <Link title="Home" itemProp="item" href="/">
            <span itemProp="name">Home</span>
          </Link>
          <meta itemProp="position" content="1" />
        </span>
        <Image src={breadCrumbIcon} alt="breadcrumb" width="16" height="16" />
        <span
          className="firstSpan"
          itemProp="itemListElement"
          itemScope
          itemType="http://schema.org/ListItem"
        >
          <Link title="Articles" itemProp="item" href="/articles">
            <span itemProp="name">Articles</span>
          </Link>
          <meta itemProp="position" content="2" />
        </span>
      </div>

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
            <ArticleDivs
              smallView={false}
              articles={data.slice(0, 1)}
            />
          </div>

          <div className={styles.normalArticleListingDiv}>
            <ArticleDivs
              smallView={false}
              articles={data.slice(1, 3)}
            />
            <ArticleDivs
              smallView={false}
              articles={data.slice(3, 5)}
            />
          </div>
        </div>

        <div className={styles.pagination}>
          {/* Left Arrow */}
          <Link
            href={`/articles?page=${page - 1}`}
            className={`${styles.arrowBtn} ${page === 1 ? styles.disabled : ''}`}
            aria-disabled={page === 1}
            tabIndex={page === 1 ? -1 : 0}
          >
            &#x2039;
          </Link>

          <div className={styles.pagesWrapper}>
          {/* Page Numbers */}
          {Array.from({ length: totalPages }, (_, i) => (
            <Link
              key={i + 1}
              href={`/articles?page=${i + 1}`}
              className={`${styles.pageBtn} ${page === i + 1 ? styles.active : ''}`}
            >
              {(i + 1).toString().padStart(2, '0')}
            </Link>
          ))}
          </div>

          {/* Right Arrow */}
          <Link
            href={`/articles?page=${page + 1}`}
            className={`${styles.arrowBtn} ${page === totalPages ? styles.disabled : ''}`}
            aria-disabled={page === totalPages}
            tabIndex={page === totalPages ? -1 : 0}
          >
            &#x203A;
          </Link>
        </div>
      </div>
    </>
  );
}
