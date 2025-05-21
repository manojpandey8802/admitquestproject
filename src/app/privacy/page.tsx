import Style from "../privacy/privacy.module.scss";
import BackButton from "../../components/BackButton/BackButton";
import CONFIG from "@/config";
import { createMetadata } from "../../components/SEO";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "Read Admit Quest's privacy policy to understand how we collect, use, and protect your personal information.",
});

const PrivacyPolicy = () => {
  return (
    <>
      <div className={Style.privacyheader}>
        <BackButton />
        <h1>Privacy Policy</h1>
      </div>

      <div className={Style.privacypolicy}>
        <h2>Introduction</h2>
          <p>
            Welcome to AdmitQuest. This Privacy Policy explains how Set Education Technology Private Limited (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, and protects your personal information when you use our college application platform, AdmitQuest (the &quot;Service&quot;).
          </p>
          <p>
            By accessing or using AdmitQuest, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our Service.
          </p>

        <h2>Information We Collect</h2>
        <p>
          We collect the following personal information when you register for
          and use AdmitQuest:
        </p>

        <ul>
          <li>
            <strong>Name:</strong> To identify you in our system and on your
            applications
          </li>
          <li>
            <strong>Email Address:</strong> To identify you in our system and on
            your applications
          </li>
          <li>
            <strong>Phone Number:</strong> To contact you regarding important
            updates or inquiries
          </li>
        </ul>

        <h2>How We Use Your Information</h2>
        <p>We use the information we collect for the following purposes:</p>

        <ol>
          <li>
            <strong>To provide and maintain our Service:</strong> Including
            registering your account and managing your college applications
          </li>
          <li>
            <strong>To communicate with you:</strong> About your account,
            application status, and other important updates
          </li>
          <li>
            <strong>To share with colleges and universities:</strong> For
            admission purposes when you apply through our platform
          </li>
          <li>
            <strong>To improve our Service:</strong> Based on your interaction
            with the platform
          </li>
        </ol>

        <h2>Tracking Technologies and Cookies</h2>
        <p>
          We use various analytics tools to track and collect information about
          how you interact with our website. These tools may use cookies or
          similar tracking technologies to gather information about your
          browsing activities and preferences.
        </p>
        <p>
          The analytics data helps us understand how users engage with our
          platform, allowing us to improve user experience and optimize our
          services.
        </p>

        <h2>Data Sharing and Disclosure</h2>
        <p>
          We implement appropriate security measures to protect your personal
          information from unauthorized access, alteration, disclosure, or
          destruction. However, no method of transmission over the Internet or
          electronic storage is 100% secure, and we cannot guarantee absolute
          security.
        </p>

        <h2>Your Rights</h2>
        <p>You have the right to:</p>
        <ol>
          <li>
            <strong>Access</strong> the personal information we hold about you
          </li>
          <li>
            <strong>Correct</strong> inaccurate or incomplete information
          </li>
          <li>
            <strong>Delete</strong> your personal information from our systems
            (subject to our legal obligations)
          </li>
          <li>
            <strong>Withdraw consent</strong> for the processing of your data
            for specific purposes
          </li>
        </ol>
        <p>
          To exercise these rights, please contact us at the email address
          provided below.
        </p>

        <h2>Children&apos;s Privacy</h2>

        <p>
          Our Service is not intended for use by children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
        </p>

        <h2>Changes to This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We will notify
          you of any changes by posting the new Privacy Policy on this page and
          updating the &quot;Last Updated&quot; date.
        </p>

        <h2>Contact Us</h2>
        <p>If you have any questions or concerns about this Privacy Policy, please contact us at:</p>
        <ul>
          <li>Email: <a href="mailto:info@admitquest.ai">info@admitquest.ai</a></li>
          <li>Website: <a href={CONFIG.appBaseUrl} target="_blank" rel="noopener noreferrer">admitquest.ai</a></li>
        </ul>

        <h2>Governing Law</h2>
        <p>
          This Privacy Policy shall be governed by and construed in accordance with the laws of the jurisdiction in which Set Education Technology Private Limited operates, without regard to its conflict of law provisions.
        </p>

        <p>By accessing the Website or placing an order or sending any information, you are communicating with the Company electronically and you agree to receive communications (including transactional, promotional and/or commercial messages) from the Company periodically and as and when required. We may communicate with you by e-mail, SMS, phone call or by posting notices on the Website or by any other mode of communication</p>
      </div>
    </>
  );
};

export default PrivacyPolicy;
