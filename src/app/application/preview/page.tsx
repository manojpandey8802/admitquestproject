"use client";
import { useApplications } from "@/hooks/useApplications";
import { useSession } from "next-auth/react";
import BackButton from "@/components/BackButton/BackButton";
import styles from "../applicationCart.module.scss";
import Link from "next/link";
import Image from "next/image";
import Summary from "../components/summary/Summary";

export default function PreviewApplication() {
    const { data: session } = useSession();
    const { applicationsData } = useApplications(session?.accessToken || "");
    return (
        <>
        <div className={styles.topHeader}>
        <div className={styles.applicationCartHeader}>
          <BackButton />
          <span>Preview</span>
        </div>
      </div>

      <div className={styles.scrollableContainer}>
        <div id={styles.previewApplication}>
            <p className={styles.previewApplicationHeader}> Applying in</p>

            <div className={styles.previewApplicationBody}>
                {applicationsData?.applications.map((application) => (
                <div className={styles.previewApplicationDiv} key={application.id}>
                    <Image src={application.institute.logo} alt="arrow right" width={32} height={32} />
                    <p>{application.institute.display_name}</p>
                    <span>{application.institute_program.institute_course_name}</span>
                </div>
                ))}
            </div>
        </div>
        {applicationsData && <Summary applicationsData={applicationsData} />}

        <div className={styles.paymentButton}>
        <Link href={`${process.env.NEXT_PUBLIC_API_URL}/payment/checkout/${applicationsData?.cart.id}`} className={styles.paymentButtonLink}>To pay ₹{applicationsData?.cart.final_amount}</Link>
        </div>

        </div>

        </>
    )
}
