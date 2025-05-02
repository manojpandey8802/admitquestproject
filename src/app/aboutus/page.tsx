import Style from '../privacy/privacy.module.scss';
import BackButton from "../../components/BackButton/BackButton";
import { createMetadata } from "@/components/SEO";

export const metadata = createMetadata({
  title: "About Us",
  description: "Learn more about AdmitQuest's mission, vision, and how we're simplifying college admissions for students.",
});

const AboutUs = () => {
  return (
    <>
      <div className={Style.privacyheader}>
        <BackButton />
        <h1>About Us</h1>
      </div>

      <div className={Style.privacypolicy}>
        <h2>Our Mission</h2>
        <p>
          At AdmitQuest, our mission is to help students get admitted to their dream colleges.
          We believe that every student deserves the opportunity to access quality education that
          aligns with their aspirations and potential. We re committed to making the college
          application process as seamless and stress-free as possible.
        </p>

        <h2>Our Vision</h2>
        <p>
          Our vision is to create the easiest and most efficient college application process for students worldwide.
          We aim to remove barriers, simplify complexities, and provide the support students need during this critical
          phase of their academic journey.
        </p>

        <h2>What We Do</h2>
        <p>
          AdmitQuest is a comprehensive college application platform developed by Set Education Technology Private Limited.
          We specialize in simplifying the often overwhelming process of applying to multiple colleges.
        </p>

        <h2>How We Help Students</h2>
        <ul>
          <li><strong>Streamlined Applications:</strong> Apply to multiple colleges through a single, user-friendly platform</li>
          <li><strong>Expert Counseling:</strong> Access guidance from experienced counselors who have helped over 1,000 students</li>
          <li><strong>Simplified Forms:</strong> Navigate through simplified application forms designed to save time and reduce stress</li>
          <li> <strong>College Integration:</strong> Benefit from our direct integration with partner colleges for smoother application processing</li>
          <li> <strong>Cost-Effective Solutions:</strong> Take advantage of our discounted pricing compared to individual applications</li>
        </ul>

        <h2>Our Approach</h2>
        <p>
            We understand that each student&apos;s journey is unique. Our platform combines technology with personalized guidance
            to create an application experience tailored to individual needs. By centralizing the application process, we help
            students focus on what truly matters – preparing for their academic future.
        </p>

        <h2>Why Choose AdmitQuest</h2>
        <ul>
          <li> <strong>Expertise:</strong> Our counselors bring proven experience in guiding students through successful college admissions</li>
          <li><strong>Efficiency:</strong> Manage all your applications in one place, saving valuable time and reducing duplicate efforts</li>
          <li><strong>Support:</strong> Receive guidance at every step of your application journey</li>
          <li><strong>Affordability:</strong> Access premium application services at competitive rates</li>
        </ul>

        <h2>Our Team</h2>
        <p>
          AdmitQuest is powered by a dedicated team of education enthusiasts, technology experts, and experienced counselors
          who share a common goal – to transform the college application experience for students across India and beyond.
        </p>

        <h2>Connect With Us</h2>
        <p>
            We&apos;re excited to be part of your educational journey. If you have questions or need assistance with your college
            applications, please reach out to us at <a href="mailto:info@admitquest.ai">info@admitquest.ai</a>.
            <br />
            Together, let&apos;s turn your college dreams into reality.

        </p>

        <h2>Office Operational Address</h2>
        <p>
           9th Floor, Tower-B, Unitech Cyber Park , Sector-39 , Gurgaon, Haryana, India, 122003
        </p>
      </div>
    </>
  );
};

export default AboutUs;
