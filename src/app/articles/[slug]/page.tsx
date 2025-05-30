import styles from "../ArticleListing.module.scss";
import ArticleDivs from "../components/ArticleDiv/ArticleDivs";
import { getArticleDetails } from "../../../api/services/articles";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const articleData = await getArticleDetails(resolvedParams.slug);

    console.log(articleData)

    if (!articleData?.data) {
      return {
        title: 'Article Not Found',
        description: 'The requested article could not be found.'
      };
    }

    return {
      title: articleData.data.meta_title,
      description: articleData.data.meta_description,
      openGraph: {
        title: articleData.data.meta_title,
        description: articleData.data.meta_description,
        type: 'article',
        publishedTime: articleData.data.created_at,
        modifiedTime: articleData.data.updated_at,
      },
      twitter: {
        card: 'summary_large_image',
        title: articleData.data.meta_title,
        description: articleData.data.meta_description || articleData.data.title,
      }
    };
  } catch (error) {
    console.log(error)
    return {
      title: 'Article Not Found',
      description: 'An error occurred while loading the article.'
    };
  }
}

export default async function ArticlePage({
  params,
  searchParams,
}: PageProps) {
  try {
    const [resolvedParams] = await Promise.all([params, searchParams]);
    const articleData = await getArticleDetails(resolvedParams.slug);
    
    if (!articleData?.data) {
      notFound();
    }

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": articleData.data.meta_title,
      "description": articleData.data.meta_description || articleData.data.title,
      "image": articleData.data.featured_image || "",
      "datePublished": articleData.data.created_at,
      "dateModified": articleData.data.updated_at,
      "publisher": {
        "@type": "Organization",
        "name": "AdmitQuest",
        "logo": {
          "@type": "ImageObject",
          "url": "https://d13loartjoc1yn.cloudfront.net/upload/library/1748587399admitQuestLogo.webp"
        }
      }
    };

    return (
      <>
        
        
        <div id={styles.articleDetailsWrapper}>
        <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
                }}
            />
          <h1>{articleData.data.meta_title}</h1>

          <span className={styles.readTime}>
            1 min read, Updated on Aug 9, 2024 11:51 IST
          </span>

          <div className={styles.articleFlexDivWrap}>
            <div className={styles.leftSideDiv}>
              <div className={styles.articleContentDiv}>
        <div dangerouslySetInnerHTML={{__html: `${articleData.data.content}`}}/>

              </div>
            </div>

            <div className={styles.rightSideDiv}>
              <h3>Similar Articles</h3>
              <div className="similarArticleDiv">
                <ArticleDivs smallView={true}/>
                <ArticleDivs smallView={true}/>
                <ArticleDivs smallView={true}/>
                <ArticleDivs smallView={true}/>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error('Error fetching article:', error);
    notFound();
  }
}
