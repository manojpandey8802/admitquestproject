import Image from "next/image";
import styles from "./aichat.module.scss";
import AIChatIcon from "../../../public/icons/AIChat.svg";
import Link from "next/link";
export default function AIChatButton() {
    return (
            <Link href="/chat" className={styles.aichatButton}>
                <Image src={AIChatIcon} alt="AIChat" width={20} height={20} />
            </Link>
    )
}