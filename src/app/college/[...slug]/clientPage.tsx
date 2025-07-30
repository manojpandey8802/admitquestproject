"use client";
import { useState, useEffect } from "react";
import HeroSection from "../components/heroSection";
import StudentRatio from "../components/studentRatio";
import TopRecruiters from "../components/topRecruiters";
import Gallery from "../components/gallery";
import styles from "../collegePage.module.scss";
import { getCollegeDetails } from "../../../api/services/collegeDetails";
import CollegeHighlights from "../../colleges/components/collegeHighlights/CollegeHighlights";
import CourseSelection from "../components/courseSelection";
import { Course } from "../../../components/selectCoursePopup/selectCourse";
import { useCourse } from "@/context/CourseContext";
import { CollegeFeatures } from "../../colleges/components/collegeFeatures/CollegeFeatures";
import { collegeCardTypes } from "../../colleges/colleges";
import { useParams } from "next/navigation";
import ApplicationFeeSection from "../../colleges/components/collegeDetailsModal/ApplicationFeeSection";
import Image from "next/image";
import CollegeCardArrow from "../../../../public/icons/collegeCardArrow.svg";
import ProgramSelector from "@/app/colleges/components/programsSelector/ProgramSelector";
import CollegeLogo from "@/components/LogoErrorHandle";
import Link from "next/link";

interface Application {
  instituteId: number;
  courseId: number;
}

export default function Page() {
  const params = useParams();
  const slug =
    params && params.slug
      ? Array.isArray(params.slug)
        ? params.slug
        : [params.slug]
      : [];
  const [collegeData, setCollegeData] = useState<collegeCardTypes | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCourses, setSelectedCourse] = useState<Course | null>(null);
  const { setSelectedCourse: setGlobalSelectedCourse } = useCourse();
  const [isProgramModalOpen, setIsProgramModalOpen] = useState(false);
  const [preSelectedProgram, setPreSelectedProgram] = useState<number | null>(null);

  const [collegeSlug, courseSlug] = slug;

  // Helper to get course from localStorage
  const getLocalStorageCourse = () => {
    try {
      const stored = localStorage.getItem("selectedCourse");
      if (stored) return JSON.parse(stored);
    } catch {}
    return null;
  };

  // Add placeholder state for application status
  const [isApplicationAdded, setIsApplicationAdded] = useState(false);
  const [isAlreadyApplied, setIsAlreadyApplied] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      try {
        const addedApplications = JSON.parse(
          localStorage.getItem("addedColleges") || "[]"
        );
        const orderedApplications = JSON.parse(
          localStorage.getItem("orderedApplications") || "[]"
        );
        const isAdded = addedApplications.some((app: Application) => {
          console.log(app.instituteId, collegeData?.id);
          console.log(app.courseId, collegeData?.courseSummaries?.[0]?.id);
          return (
            app.instituteId === collegeData?.id &&
            app.courseId === selectedCourses?.id
          );
        });

        const isOrdered = orderedApplications.some(
          (app: Application) =>
            app.instituteId === collegeData?.id &&
            app.courseId === collegeData?.courseSummaries?.[0]?.id
        );

        console.log("Is Application Added:", isAdded);
        setIsApplicationAdded(isAdded);
        setIsAlreadyApplied(isOrdered);
      } catch (error) {
        console.error("Error parsing applications from localStorage:", error);
        setIsApplicationAdded(false);
        setIsAlreadyApplied(false);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [collegeData, selectedCourses?.id]);

  // Handler to open ProgramSelector modal
  const handleOpenProgramSelector = (programId?: number) => {
    setPreSelectedProgram(programId || null);
    setIsProgramModalOpen(true);
  };

  // Handler for closing ProgramSelector modal
  const handleProgramModalClose = (wasSuccessful: boolean = false) => {
    setIsProgramModalOpen(false);
    setPreSelectedProgram(null); // Reset pre-selected program
    if (wasSuccessful && data.id && data.courseSummaries?.[0]?.id) {
      try {
        const addedApplications = JSON.parse(
          localStorage.getItem("addedColleges") || "[]"
        );
        const isAlreadyAdded = addedApplications.some(
          (app: { instituteId: number; courseId: number }) =>
            app.instituteId === data.id &&
            app.courseId === data.courseSummaries?.[0]?.id
        );

        if (!isAlreadyAdded) {
          addedApplications.push({
            instituteId: data.id,
            courseId: data.courseSummaries?.[0]?.id,
          });
          localStorage.setItem(
            "addedColleges",
            JSON.stringify(addedApplications)
          );
        }
        setIsApplicationAdded(true);
        // Close the CollegeDetailsModal when program selection is successful
        // onClose();
      } catch (error) {
        console.error("Error updating addedColleges in localStorage:", error);
      }
    }
  };

  // Handler for add application (show a modal or update state)
  const handleAddApplication = () => {
    // Open ProgramSelector modal instead of just toggling state
    handleOpenProgramSelector();
  };

  // Handler for showing applied modal (for demo, alert)
  const handleOpenAppliedModal = () => {
    alert("Already applied!");
  };

  // Main effect: fetch all courses, decide which to use, then fetch details for that course
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        // 1. Fetch college details without course to get all courses
        const baseDataResp = await getCollegeDetails(collegeSlug, null);
        console.log("collegedata", baseDataResp);
        const baseData = baseDataResp?.data || {};
        const courses: Course[] = baseData.courses || [];
        let courseToUse: Course | null = null;

        // 2. Decide which course to use
        if (courseSlug) {
          // If course in URL
          const found = courses.find((c) => c.slug === courseSlug);
          if (found) {
            courseToUse = found;
            localStorage.setItem("selectedCourse", JSON.stringify(found));
            setGlobalSelectedCourse(found);
          } else if (courses.length > 0) {
            courseToUse = courses[0];
            localStorage.setItem("selectedCourse", JSON.stringify(courses[0]));
            setGlobalSelectedCourse(courses[0]);
          }
        } else {
          // No course in URL
          const localCourse = getLocalStorageCourse();
          const found =
            localCourse && courses.find((c) => c.slug === localCourse.slug);
          if (found) {
            courseToUse = found;
            setGlobalSelectedCourse(found);
          } else if (courses.length > 0) {
            courseToUse = courses[0];
            localStorage.setItem("selectedCourse", JSON.stringify(courses[0]));
            setGlobalSelectedCourse(courses[0]);
          }
        }

        setSelectedCourse(courseToUse);

        // 3. Fetch college details with the selected course
        const detailsResp = await getCollegeDetails(
          collegeSlug,
          courseToUse?.slug || null
        );
        setCollegeData(detailsResp?.data || {});
      } catch (e) {
        console.log(e);
      }
      setLoading(false);
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collegeSlug, courseSlug]);

  // Handle course change from CourseSelection
  const handleCourseChange = (course: Course) => {
    setSelectedCourse(course);
    setGlobalSelectedCourse(course);
    localStorage.setItem("selectedCourse", JSON.stringify(course));
    setLoading(true);
    getCollegeDetails(collegeSlug, course.slug)
      .then((data) => setCollegeData(data?.data || {}))
      .finally(() => setLoading(false));
  };

  if (loading || !collegeData) return <div>Loading...</div>;
  const data = collegeData;
  const courses = data.courses || [];

  return (
    <>
      <HeroSection
        name={data.name || ""}
        cityName={data.city_name?.name || ""}
        stateName={data.state_name?.name || ""}
        // image={data.institute_images.images[0].file_name || "/images/books.png"}
        image={
          // Use the latest image with is_featured === 1, else fallback
          data.institute_images.images.find((img) => img.is_featured === 1)
            ?.file_name ||
          data.institute_images.images[0]?.file_name ||
          "/images/books.png"
        }
        googleRating={data.google_rating}
        nirfRank={data.institute_rank}
        lastDateToApply={data.courseSummaries?.[0]?.last_date_to_apply}
        logo={data.logo}
        instituteImages={data.institute_images}
        courseSlug={data.courseSummaries?.[0]?.course.slug}
        stateSlug={data.state_name.shortname}
      />
      <div id={styles.wrapperAfterHeroSection}>
        <CourseSelection
          courses={courses}
          initialCourseSlug={selectedCourses?.slug}
          onCourseChange={handleCourseChange}
          isSecondSection={false}
        />
        <hr className={styles.breackLine} />

        <div id={styles.keyHighlightsParent}>
          <h2>Key Highlights</h2>
          {data.courseSummaries && data.courseSummaries[0] && (
            <>
              <CollegeHighlights
                courseDisplayName={data.courseSummaries[0].course.short_name}
                programsCount={String(
                  data.programs && data.programs.count ? data.programs.count : 0
                )}
                facultyToStudentRatio={
                  data.courseSummaries[0]?.faculty_to_student_ratio
                }
                feesMin={data.courseSummaries[0]?.fees_min}
                feesMax={data.courseSummaries[0]?.fees_max}
                feesAvg={data.courseSummaries[0]?.fees_avg}
                highestPackage={
                  data.courseSummaries[0]?.highest_package
                    ? String(data.courseSummaries[0]?.highest_package)
                    : undefined
                }
                roi={
                  data.courseSummaries[0]?.roi
                    ? `${String(data.courseSummaries[0]?.roi)}%`
                    : 'N/A'
                }
                averagePackage={
                  data.courseSummaries[0]?.average_package
                    ? String(data.courseSummaries[0]?.average_package)
                    : undefined
                }
              />
            </>
          )}
        </div>
        <hr className={styles.breackLine} />

        {data.features.admitquest.length > 0 && (
          <>
            <div id={styles.collegeFeatureParent}>
              <h2>College Features</h2>
              <div className={styles.collegeFeatureWrapper}>
                <CollegeFeatures
                  title="Verified by Admitquest"
                  features={data.features.admitquest}
                  icons={data.instituteFeatures
                    .filter((feature) => feature.certified_by === "admitquest")
                    .map((feature) => feature.feature.type)}
                  featureType="admitquest"
                />
                <CollegeFeatures
                  title="Verified by Portals"
                  features={data.features.portals}
                  icons={data.instituteFeatures
                    .filter((feature) => feature.certified_by === "portals")
                    .map((feature) => feature.feature.type)}
                  featureType="portals"
                />
                <CollegeFeatures
                  title="Verified by College"
                  features={data.features.college}
                  icons={data.instituteFeatures
                    .filter((feature) => feature.certified_by === "college")
                    .map((feature) => feature.feature.type)}
                  featureType="college"
                />
              </div>
            </div>
            <hr className={styles.breackLine} />
          </>
        )}

        {/* Program Apply Section Start */}
        <div id={styles.programToApplyWrapper}>
          <div className={styles.topWrapSection}>
            <h2>Programs to Apply for</h2>
            <CourseSelection
              courses={courses}
              initialCourseSlug={selectedCourses?.slug}
              onCourseChange={handleCourseChange}
              isSecondSection = {true}
            />
            {/* <span >
              {data.courseSummaries[0].course.short_name}
              <Image alt="Courses" src={arrowDown} width={24} height={24} />
            </span> */}
          </div>
          <div className={styles.programsWrapper}>
            {data.institutePrograms.slice(0, 5).map((program) => (
              <div className={styles.programsDiv} key={program.id}>
                <p>{program.program.name}</p>
                <span onClick={() => handleOpenProgramSelector(program.id)}>Apply Now</span>
              </div>
            ))}
          </div>
          <button onClick={() => handleOpenProgramSelector()}>
            Show All Programs to Apply
          </button>
        </div>
        {/* Program Apply Section End */}

        <hr className={styles.breackLine} />
        <Gallery institute_images={data.institute_images} />
        {data.institute_recruiters && data.institute_recruiters.length > 0 && (
          <>
            <hr className={styles.breackLine} />
            <TopRecruiters institute_recruiters={data.institute_recruiters} />
        <hr className={styles.breackLine} />
          </>
        )}

        {Array.isArray(data.institute_ratings) && data.institute_ratings[0] && (
          <StudentRatio
            ratingsData={
              data.institute_ratings[0] as Record<string, string | number>
            }
            reviewCount={data.institute_ratings[0].total_rating_count || 0}
            googleRating={data.google_rating || 0}
            studentRating={data.institute_ratings[0].overall_rating || 0}
          />
        )}

        <hr className={styles.breackLine} />

        <div id={styles.similarCollegesWrapper}>
          <h2>Similar Colleges</h2>

          <div className={styles.similarCollegesWrapper}>
            {data.similar_colleges.map((inst, i) => (
              <Link href={`/college/${inst.slug}`} key={i}>
                <div className={styles.collegeListingDiv}>
                  <div className={styles.collegeDetails}>
                    <CollegeLogo logo={inst.logo} name={inst.name} />
                    <div>
                      <h3 className={styles.collegeName}>{inst.name}</h3>
                      <p className={styles.collegeLocation}>
                        {inst.city_name.name}
                      </p>
                      <div className={styles.collegeRatingandNirf}>
                        {inst.google_rating !== null && (
                          <span>
                            <b>{inst.google_rating}</b>/5
                            <Image
                              src="/icons/googleIcon.svg"
                              alt=""
                              width={14}
                              height={14}
                            />
                          </span>
                        )}

                        {inst.institute_rank !== null &&
                          inst.institute_rank.length > 0 && (
                            <span>
                              <b>#{inst.institute_rank[0].rank}</b>&nbsp;
                              {inst.institute_rank[0].ranking_body}
                            </span>
                          )}
                      </div>
                    </div>
                  </div>
                  <Image
                  alt="college link"
                  src={CollegeCardArrow}
                  width={16}
                  height={24}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div id={styles.applicationAddSection}>
        <ApplicationFeeSection
          courseSummary={data.courseSummaries[0]}
          isApplicationAdded={isApplicationAdded}
          isAlreadyApplied={isAlreadyApplied}
          onAddApplication={handleAddApplication}
          onOpenAppliedModal={handleOpenAppliedModal}
        />
      </div>
      <ProgramSelector
        isOpen={isProgramModalOpen}
        onClose={(success) => handleProgramModalClose(success)}
        selectedCourse={data.courseSummaries[0].course.short_name}
        courses={{
          count: data.programs.count,
          list: data.programs.list.map((program) => ({
            ...program,
            institute_course_name: program.name,
            id: program.institute_program_id,
          })),
        }}
        instituteName={data.name}
        courseName={data.courseSummaries[0].course.short_name}
        instituteLogo={data.logo}
        instituteCity={data.city_name.name}
        instituteState={data.state_name.name}
        instituteCourseSummaryId={data.courseSummaries[0].id}
        savedMoney={
          data.courseSummaries[0].total_amount -
          data.courseSummaries[0].final_amount
        }
        buttonType="addApplication"
        applicationId={null}
        instituteProgramIds={null}
        onProgramUpdate={() => {}}
        isFromProfile={true}
        selectedPrograms={preSelectedProgram ? [preSelectedProgram] : []}
        setSelectedPrograms={(programs) => {
          if (Array.isArray(programs)) {
            setPreSelectedProgram(programs.length > 0 ? programs[0] : null);
          }
        }}
      />
    </>
  );
}
