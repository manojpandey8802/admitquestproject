import styles from "../ArticleListing.module.scss";
import ArticleDivs from "../components/ArticleDiv/ArticleDivs";
export default function ArticlePage() {
  return (
    <>
      <div id={styles.articleDetailsWrapper}>
        <h1>
          Mumbai University Admission 2024: CDOE UG, PG Registration Ongoing;
          Know Important Dates
        </h1>

        <span className={styles.readTime}>
          1 min read, Updated on Aug 9, 2024 11:51 IST
        </span>

        <div className={styles.articleFlexDivWrap}>
          <div className={styles.leftSideDiv}>
            <div className={styles.articleContentDiv}>
              <p>
                Mumbai University CDOE admission 2024 is ongoing for first-year
                BA, BCom, and BSc courses till August 16, 2024, while admission
                to second and third-year BA, BCom, and BSc, MA, MSc, MCom
                admission is ongoing till August 22, 2024. 
              </p>

              <h3>Mumbai University CDOE Admission Dates 2024 </h3>
              <span>
                University of Mumbai (MU) is currently accepting applications
                for Centre for Distance and Online Education (CDOE) admission
                for several undergraduate and postgraduate courses. Students
                willing to attend Mumbai University CDOE admission 2024 are
                advised to check the eligibility criteria for their desired
                programme and apply for their preferred course at the earliest.
                Mumbai University distance learning admission 2024 is ongoing
                for first-year BA, BCom, and BSc courses till August 16, 2024.
                On the other hand, the second and third-year BA, BCom, and BSc,
                MA, MSc, MCom admission is ongoing till August 22, 2024. 
              </span>

              <table className="ck-table-resized">
                <tbody>
                  <tr>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>
                            <strong>Particulars</strong>
                          </span>
                        </span>
                      </p>
                    </td>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>
                            <strong>Details</strong>
                          </span>
                        </span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>Level of Study</span>
                        </span>
                      </p>
                    </td>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>Doctoral (PhD) / Masters</span>
                        </span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>Institution</span>
                        </span>
                      </p>
                    </td>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>DAAD (German Academic Exchange Service)</span>
                        </span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>Study in</span>
                        </span>
                      </p>
                    </td>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>Germany</span>
                        </span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>Courses Offered</span>
                        </span>
                      </p>
                    </td>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>
                            - Economic Sciences, Law - Agricultural and Forest
                            Sciences - Art, Design - Engineering and Natural
                            Sciences - Humanities and Social Sciences - Language
                            and Cultural Studies - Mathematics, Natural Sciences
                            - Medicine, Health Sciences - Complete list of
                            Postgraduate Courses available
                          </span>
                        </span>
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>Program Period</span>
                        </span>
                      </p>
                    </td>
                    <td>
                      <p dir="ltr">
                        <span>
                          <span>
                            Between 12 and 36 months depending on the chosen
                            study program
                          </span>
                        </span>
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.rightSideDiv}>
            <h3>Similar Articles</h3>
            <div className="similarArticleDiv">
              <ArticleDivs />
              <ArticleDivs />
              <ArticleDivs />
              <ArticleDivs />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
