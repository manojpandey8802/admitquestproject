import HeroSection from "./components/heroSection";
import { createMetadata } from "../../components/SEO";
import StudentRatio from "./components/studentRatio";
import TopRecruiters from "./components/topRecruiters";
import styles from "./collegePage.module.scss";
import Gallery from "./components/gallery";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Read Admit Quest's privacy policy to understand how we collect, use, and protect your personal information.",
});

export default function CollegeProfile() {
  return (
    <>
      <HeroSection />
      <StudentRatio />
      <hr className={styles.breackLine} />
    <Gallery/>
      <hr className={styles.breackLine} />
      <TopRecruiters />
    </>
  );
}
