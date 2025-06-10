import styles from "../ArticleListing.module.scss";
import ArticleDivs from "../components/ArticleDiv/ArticleDivs";
import {
  getArticleDetails,
  getSimilarArticlesListing,
  getArticlesListing,
} from "../../../api/services/articles";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import breadCrumbIcon from "../../../../public/icons/breadcrumbArrow.svg";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "long" });
  const year = date.getFullYear();

  // Add ordinal suffix to day
  const ordinal = (day: number) => {
    if (day > 3 && day < 21) return day + "th";
    switch (day % 10) {
      case 1:
        return day + "st";
      case 2:
        return day + "nd";
      case 3:
        return day + "rd";
      default:
        return day + "th";
    }
  };

  return `${ordinal(day)} ${month} ${year}`;
};

const cleanHtml = (html: string): string => {
  // Remove inline styles
  let cleanedHtml = html.replace(/style="[^"]*"/g, "");

  // Remove &nbsp; entities
  cleanedHtml = cleanedHtml.replace(/&nbsp;/g, " ");

  return cleanedHtml;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const articleData = await getArticleDetails(resolvedParams.slug);

    if (!articleData?.data) {
      return {
        title: "Article Not Found",
        description: "The requested article could not be found.",
      };
    }

    return {
      title: articleData.data.meta_title,
      description: articleData.data.meta_description,
      openGraph: {
        title: articleData.data.meta_title,
        description: articleData.data.meta_description,
        type: "article",
        publishedTime: articleData.data.created_at,
        modifiedTime: articleData.data.updated_at,
      },
      twitter: {
        card: "summary_large_image",
        title: articleData.data.meta_title,
        description:
          articleData.data.meta_description || articleData.data.title,
      },
    };
  } catch (error) {
    console.log(error);
    return {
      title: "Article Not Found",
      description: "An error occurred while loading the article.",
    };
  }
}

export default async function ArticlePage({ params, searchParams }: PageProps) {
  try {
    const [resolvedParams] = await Promise.all([params, searchParams]);
    const articleData = await getArticleDetails(resolvedParams.slug);

    if (!articleData?.data) {
      notFound();
    }

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: articleData.data.meta_title,
      description: articleData.data.meta_description || articleData.data.title,
      image: articleData.data.featured_image || "",
      datePublished: articleData.data.created_at,
      dateModified: articleData.data.updated_at,
      publisher: {
        "@type": "Organization",
        name: "AdmitQuest",
        logo: {
          "@type": "ImageObject",
          url: "https://d13loartjoc1yn.cloudfront.net/upload/library/1748587399admitQuestLogo.webp",
        },
      },
    };

    const articleList = await getArticlesListing(1);

    console.log(articleData.data.featured_image);

    let similarArticles = { data: [] };
    if (articleData.data.course) {
      const response = await getSimilarArticlesListing(
        articleData.data.course.id
      );
      // Filter out the current article from similar articles
      similarArticles = {
        data: response.data.filter(
          (article: { id: number }) => article.id !== articleData.data.id
        ),
      };
    }

    return (
      <>
        <div id={styles.articleDetailsWrapper}>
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
            <Image
              src={breadCrumbIcon}
              alt="breadcrumb"
              width="16"
              height="16"
            />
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
            <Image
              src={breadCrumbIcon}
              alt="breadcrumb"
              width="16"
              height="16"
            />

            <span
              className="firstSpan"
              itemProp="itemListElement"
              itemScope
              itemType="http://schema.org/ListItem"
            >
              <Link
                title="Articles"
                itemProp="item"
                href={`/articles/${articleData.data.slug}`}
              >
                <span itemProp="name">{articleData.data.short_name}</span>
              </Link>
              <meta itemProp="position" content="3" />
            </span>
          </div>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
            }}
          />
          <h1>{articleData.data.name}</h1>

          <span className={styles.readTime}>
            {articleData.data.min_read_time} min read, Updated on{" "}
            {formatDate(articleData.data.updated_at)}
          </span>

          <div className={styles.articleFlexDivWrap}>
            <div className={styles.leftSideDiv}>
              <div className={styles.articleContentDiv}>

            {articleData.data.featured_image && (
              <Image 
                src={articleData.data.featured_image}
                alt="Featured Image"
                width={100}
                height={200}
              />
            )}
              
                <div
                  dangerouslySetInnerHTML={{
                    __html: cleanHtml(articleData.data.content),
                  }}
                />
              </div>
            </div>

            {similarArticles.data.length > 0 ? (
              <div className={styles.rightSideDiv}>
                <h3>Similar Articles</h3>
                <div className="similarArticleDiv">
                  <ArticleDivs
                    smallView={true}
                    articles={similarArticles.data}
                  />
                </div>
              </div>
            ) : (
              <div className={styles.rightSideDiv}>
                <h3>Other Articles</h3>
                <div className="similarArticleDiv">
                  <ArticleDivs smallView={true} articles={articleList.data} />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={styles.floatingWrapper}>
          <div className={styles.floatingCtaDiv}>
            <p>{articleData.data.meta_title}</p>
            {articleData.data.course == null ? (
              <Link href={"/"}>Start Your Application</Link>
            ) : (
              console.log(articleData),
              <Link
                href={
                  articleData.data.state
                    ? `/colleges/${articleData.data.course.slug}-${articleData.data.state.shortname}`
                    : `/colleges?course=${articleData.data.course.slug}-${articleData.data.course.id}`
                }
              >
                Explore {articleData.data.course.short_name} Colleges
              </Link>
            )}
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error("Error fetching article:", error);
    notFound();
  }
}
