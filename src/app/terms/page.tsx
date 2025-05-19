import Style from '../privacy/privacy.module.scss';
import BackButton from "../../components/BackButton/BackButton";
import CONFIG from "@/config";
import { createMetadata } from "@/components/SEO";

export const metadata = createMetadata({
  title: "Terms & Conditions – AdmitQuest",
  description: "Read the terms and conditions for using the AdmitQuest platform and its services.",
});

const TermsandConditions = () => {
  return (
    <>
      <div className={Style.privacyheader}>
        <BackButton />
        <h1>Terms and Conditions</h1>
      </div>

      <div className={Style.privacypolicy}>
        <h2><strong>1</strong> Introduction</h2>
        <p>
          Welcome to AdmitQuest. These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of the AdmitQuest platform and website (collectively, the &quot;Service&quot;) operated by Set Education Technology Private Limited (&quot;we,&quot; &quot;us,&quot; &quot;our,&quot; or &quot;Company&quot;).
        </p>
        <p>
          By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of the Terms, you may not access the Service.
        </p>

        <h2><strong>2</strong> Definitions</h2>
        <ul>
          <li><strong>&quot;User,&quot; &quot;You,&quot; &quot;Your&quot;</strong> refers to the individual accessing or using the Service.</li>
          <li><strong>&quot;Content&quot;</strong> means any information, data, text, or other materials that users provide to the Service.</li>
          <li><strong>&quot;College&quot;</strong> refers to any educational institution listed on our platform.</li>
        </ul>
        <h2><strong>3</strong> Account Registration</h2>
        <h4><strong>3.1</strong> Account Creation</h4>
        <p>To use certain features of the Service, you must create an account. You must provide accurate and complete information.</p>

        <h4><strong>3.2</strong> Account Responsibilities</h4>
        <p>You are responsible for maintaining the confidentiality of your account credentials and all activities under your account.</p>

        <h4><strong>3.3</strong> Minimum Age Requirement</h4>
        <p>Users under 13 years of age are not permitted to use the Service. By using the Service, you represent that you are at least 13 years old.</p>

        <h2><strong>4</strong> Service Description</h2>
        <p>AdmitQuest is a college application platform that enables users to apply to multiple colleges through a single interface.</p>

        <h2><strong>5</strong> Payment Terms</h2>
        <h4><strong>5.1</strong> Application Fees</h4>
        <p>Application fees are set by the respective colleges and not by us.</p>

        <h4><strong>5.2</strong> Payment Processing</h4>
        <p>You agree to pay all fees associated with your use of the Service via our designated payment methods.</p>

        <h4><strong>5.3</strong> Refund Policy</h4>
        <p>Fees are non-refundable. Any refund requests must be directed to the respective college.</p>

        <h2><strong>6</strong> User Conduct</h2>
        <p>You agree not to use the Service to:</p>
        <ul>
          <li>Engage in unlawful or fraudulent activity</li>
          <li>Breach or attempt to breach platform security</li>
          <li>Scrape, harvest, or collect data without permission</li>
          <li>Impersonate another person or entity</li>
          <li>Upload malicious code</li>
          <li>Disrupt the functionality of the Service</li>
        </ul>

        <h2><strong>7</strong> Account Termination</h2>
        <h4><strong>7.1</strong> Termination by You</h4>
        <p>You may terminate your account by contacting us at info@admitquest.ai.</p>

        <h4><strong>7.2</strong> Termination by Us</h4>
        <p>We may suspend or terminate your account at our discretion without notice.</p>

        <h4><strong>7.3</strong> Effect of Termination</h4>
        <p>Upon termination, your right to use the Service ends. Certain terms survive termination.</p>

        <h2><strong>8</strong> Intellectual Property</h2>
        <h4><strong>8.1</strong> Our Intellectual Property</h4>
        <p>All content and functionality of the Service belong to Set Education Technology Private Limited.</p>

        <h4><strong>8.2</strong> Your Content</h4>
        <p>You retain rights to your content but grant us a license to use it as needed to provide the Service.</p>

        <h2><strong>9</strong> Disclaimers</h2>
        <h4><strong>9.1</strong> Service Provided &quot;As Is&quot;</h4>
        <p>The Service is provided &quot;as is&quot; without warranties of any kind.</p>


        <h4><strong>9.2</strong> No Guarantee of Admission</h4>
        <p>Using AdmitQuest does not guarantee college admission.</p>

        <h4><strong>9.3</strong> Accuracy of Information</h4>
        <p>We do not guarantee that college information on the platform is accurate or current.</p>

        <h2><strong>10</strong> Limitation of Liability</h2>
        <p>We are not liable for indirect or consequential damages resulting from your use of the Service.</p>

        <h2><strong>11</strong> Indemnification</h2>
        <p>You agree to indemnify and hold us harmless from claims arising from your use of the Service.</p>

        <h2><strong>12</strong> Governing Law</h2>
        <p>These Terms are governed by Indian law.</p>

        <h2><strong>13</strong> Dispute Resolution</h2>
        <p>Any disputes will be governed by Indian law and jurisdiction.</p>

        <h2><strong>14</strong> Changes to Terms</h2>
        <p>We may update these Terms at any time. Continued use of the Service constitutes acceptance of changes.</p>

        <h2><strong>15</strong> Contact Us</h2>
        <p>If you have questions, contact us at:</p>
       <ul>
          <li>Email: <a href="mailto:info@admitquest.ai">info@admitquest.ai</a></li>
          <li>Website: <a href={CONFIG.appBaseUrl} target="_blank" rel="noopener noreferrer">admitquest.ai</a></li>
        </ul>
      

        <p>By using our Service, you acknowledge that you’ve read and agree to these Terms and Conditions.</p>

        <p>By accessing the Website or placing an order or sending any information, you are communicating with the Company electronically and you agree to receive communications (including transactional, promotional and/or commercial messages) from the Company periodically and as and when required. We may communicate with you by e-mail, SMS, phone call or by posting notices on the Website or by any other mode of communication</p>
      </div>
    </>
  );
};

export default TermsandConditions;
