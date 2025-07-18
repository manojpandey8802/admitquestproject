import type { Metadata } from 'next';
import HeroSection from '../components/heroSection';
import StudentRatio from '../components/studentRatio';
import TopRecruiters from '../components/topRecruiters';
import Gallery from '../components/gallery';
import styles from '../collegePage.module.scss';
import { getCollegeDetails } from '../../../api/services/collegeDetails';
import CollegeHighlights from "../../colleges/components/collegeHighlights/CollegeHighlights";

interface PageProps {
  params: { slug: string[] };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const [collegeSlug, course] = params.slug;
    const collegeData = await getCollegeDetails(collegeSlug, course || null);
    if (!collegeData?.data) {
      return {
        title: 'College Not Found',
        description: 'The requested college could not be found.',
      };
    }
    return {
      title: collegeData.data.name || 'College Profile',
      description: collegeData.data.description || 'College details and information.',
    };
  } catch {
    return {
      title: 'College Not Found',
      description: 'The requested college could not be found.',
    };
  }
}

export default async function CollegeProfilePage({ params }: PageProps) {
    const [collegeSlug, course] = params.slug;
    const collegeData = await getCollegeDetails(collegeSlug, course || null);
    console.log(collegeData)
    const data = collegeData?.data || {};

  return (
    <>
      <HeroSection
        name={data.name || ''}
        cityName={data.city_name.name || ''}
        stateName={data.state_name.name || ''}
        image={data.image || '/images/books.png'}
        googleRating={data.google_rating}
        nirfRank={data.institute_rank}
        lastDateToApply={data.courseSummaries[0].last_date_to_apply}
        logo= {data.logo}
        instituteImages= {data.institute_images}
      />

      <div id={styles.wrapperAfterHeroSection}>
        
      <div id={styles.keyHighlightsParent}>
        <h2>Key Highlights</h2>
        {data.courseSummaries && data.courseSummaries[0] && (
          <CollegeHighlights
            courseDisplayName={data.courseSummaries[0].course.short_name}
            programsCount={String(data.programs && data.programs.count ? data.programs.count : 0)}
            facultyToStudentRatio={data.courseSummaries[0]?.faculty_to_student_ratio}
            feesMin={data.courseSummaries[0]?.fees_min}
            feesMax={data.courseSummaries[0]?.fees_max}
            feesAvg={data.courseSummaries[0]?.fees_avg}
            highestPackage={data.courseSummaries[0]?.highest_package ? String(data.courseSummaries[0]?.highest_package) : undefined}
            roi={data.courseSummaries[0]?.roi ? String(data.courseSummaries[0]?.roi) : undefined}
            averagePackage={data.courseSummaries[0]?.average_package ? String(data.courseSummaries[0]?.average_package) : undefined}
          />
        )}
      </div>
      <hr className={styles.breackLine} />

      <StudentRatio
        ratingsData={data.institute_ratings[0]}
        reviewCount={data.institute_ratings[0].total_rating_count}
        googleRating={data.google_rating}
        studentRating={data.institute_ratings[0].overall_rating}
      />
      <hr className={styles.breackLine} />
      <Gallery institute_images={data.institute_images} />
      <hr className={styles.breackLine} />
      <TopRecruiters recruiters={data.recruiters || []} />
      </div>
    </>
  );
} 