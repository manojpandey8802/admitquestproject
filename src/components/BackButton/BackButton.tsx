'use client';
import { useRouter } from 'next/navigation';
import React from 'react';
import styles from './BackButton.module.scss';
import Image from 'next/image';
import BackIcon from '../../../public/icons/backButton.svg';

interface BackButtonProps {
    onClick?: () => void; // Optional: Custom click handler
    isModal?: boolean; // Optional: Indicates if the button is in a modal
    onCloseModal?: () => void; // Optional: Function to close the modal
    className?: string; // Add this line

}

export default function BackButton({ onClick, isModal, onCloseModal, className }: BackButtonProps) {
    const router = useRouter();

    const handleClick = () => {
        if (onClick) {
            onClick(); // Call custom click handler if provided
        } else if (isModal && onCloseModal) {
            onCloseModal(); // Close modal if in modal context
        } else {
            router.back(); // Navigate back if in navigation context
        }
    };

    return (
        <button  className={`${styles.backButton} ${className}`} onClick={handleClick}>
          <Image
            src={BackIcon}
            alt="back button"
            width={24}
            height={24}
            priority
          />
        </button>
    );
}