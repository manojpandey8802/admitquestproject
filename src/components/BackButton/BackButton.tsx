// src/components/BackButton/BackButton.tsx
'use client';

import { useRouter } from 'next/navigation';
import React from 'react';
import styles from './BackButton.module.scss';

interface BackButtonProps {
    onClick?: () => void; // Optional: Custom click handler
    isModal?: boolean; // Optional: Indicates if the button is in a modal
    onCloseModal?: () => void; // Optional: Function to close the modal
}

export default function BackButton({ onClick, isModal, onCloseModal }: BackButtonProps) {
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
        <button className={styles.backButton} onClick={handleClick}>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className={styles.backIcon}
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
        </button>
    );
}