import Image from "next/image";
import styles from "./Toaster.module.scss";
import { useEffect, useState } from "react";

interface ToasterProps {
    showToaster: boolean;
    image: string;
    text: string;
    spanText: string;
    duration?: number;
    onClose?: () => void;
}

const Toaster = ({ showToaster, image, text, spanText, duration = 3000, onClose }: ToasterProps) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (showToaster) {
            setIsVisible(true);
            const timer = setTimeout(() => {
                setIsVisible(false);
                onClose?.();
            }, duration);

            return () => clearTimeout(timer);
        }
    }, [showToaster, duration, onClose]);

    if (!isVisible) return null;

    return (
        <div className={`${styles.toasterWrapper} ${isVisible ? styles.show : ""}`}>
            <Image
                src={image}
                alt="green check"
                width={24}
                height={24}
            />
            <div className={styles.warningText}>
                <p>{text}</p>
                <span>{spanText}</span>
            </div>
        </div>
    );
};

export default Toaster;

