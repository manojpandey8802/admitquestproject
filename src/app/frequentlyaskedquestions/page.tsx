import styles from "./faq.module.scss";
import { Accordion } from "@/components/faqAccordion/Accordion";
import { faqData } from "@/types/faqSchema";
import ArticleDivs from "../articles/components/ArticleDiv/ArticleDivs";

export default function FaqPage() {
    // Group FAQs by category
    const faqsByCategory = faqData.reduce((acc, faq) => {
        const category = faq.category || 'General';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(faq);
        return acc;
    }, {} as Record<string, typeof faqData>);

    // Create JSON-LD schema for FAQ
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqData.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
            }
        }))
    };

    return (
        <div id={styles.faqContainer}>
            {/* Add JSON-LD to your page */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
                }}
            />
            <h1 className={styles.title}>Frequently Asked Questions - FAQs</h1>

            <div className={styles.sectionParent}>
            <div className={styles.faqContent}>
                {Object.entries(faqsByCategory).map(([category, faqs]) => (
                    <div key={category} className={styles.category}>
                        <h2 className={styles.categoryTitle}>{category}</h2>
                        {faqs.map((faq) => (
                            <Accordion key={faq.id} title={faq.question}>
                                <p>{faq.answer}</p>
                            </Accordion>
                        ))}
                    </div>
                ))}
            </div>

            <div className={styles.articleListing}>
                <h3>Helpful Articles</h3>
            <ArticleDivs smallView={true}/>
            </div>
            </div>
        </div>
    );
}