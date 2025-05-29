"use client"
import React, { useState } from 'react';
import styles from './Accordion.module.scss';

interface AccordionProps {
    title: string;
    children: React.ReactNode;
    isOpen?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ title, children, isOpen = false }) => {
    const [isExpanded, setIsExpanded] = useState(isOpen);

    return (
        <div className={styles.accordion}>
            <button
                className={`${styles.accordionHeader} ${isExpanded ? styles.expanded : ''}`}
                onClick={() => setIsExpanded(!isExpanded)}
                aria-expanded={isExpanded}
            >
                <span>{title}</span>
                <span className={styles.icon}>{isExpanded ? '−' : '+'}</span>
            </button>
            {isExpanded && (
                <div className={styles.accordionContent}>
                    {children}
                </div>
            )}
        </div>
    );
}; 