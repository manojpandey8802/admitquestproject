import Link from "next/link";
import Image from "next/image";
import aiIcon from "../../public/icons/aiIcon.svg";

// interface chatType{
//     smallButton: string;
// }
export default function ChatButton({ smallButton }: { smallButton: string }) {
    return (
        <>
        <Link href="/chat" className={`aiChatButton ${smallButton}`}>
        Chat with AI
        <Image
        alt="AI Chat"
        src={aiIcon}
        width={16}
        height={16}
        />
        </Link>
        </>
    )
}