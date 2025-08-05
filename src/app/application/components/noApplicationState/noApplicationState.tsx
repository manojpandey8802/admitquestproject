import dynamic from "next/dynamic";
const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });
import emptyStateLottie from "../../../../../public/images/Empty.json";
import restoreStateLottie from "../../../../../public/images/restore.json";
import styles from "../../applicationCart.module.scss";
import Link from "next/link";

interface NoApplicationStateProps {
  showLastRemovedState: boolean;
  onRestore?: () => void;
}

export default function NoApplicationState({ showLastRemovedState, onRestore }: NoApplicationStateProps) {
  if (showLastRemovedState) {
    return (
      <div id={styles.LastRemovedApplicationState}>
        <div className={`${styles.lottieContainer} ${styles.restoreStateLottie}`}>
          <DynamicLottie animationData={restoreStateLottie} loop={false} />
        </div>
        <h3>Restore previously added colleges</h3>
        <p>Bring back your saved colleges to the cart and continue your application journey.</p>
        <button onClick={onRestore}>Restore my colleges</button>
      </div>
    );
  }

  return (
    <div id={styles.noApplicationState}>
      <div className={styles.lottieContainer}>
        <DynamicLottie animationData={emptyStateLottie} loop={false} />
      </div>
      <h3>Nothing&apos;s here</h3>
      <p>Your application form is empty as no college has been added yet.</p>
      <Link href="/start-application">
        Start afresh
      </Link>
    </div>
  );
}