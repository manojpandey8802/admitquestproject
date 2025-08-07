"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./onboarding.module.scss";

const onboardingData = [
  {
    headline: "Say Goodbye to Spam Calls",
    highlight: "Spam Calls",
    bodyText:
      "Receive updates only from trusted colleges without unnecessary interruptions or spam.",
  },
  {
    headline: "Stress-Free ",
    highlight: "College Search!",
    bodyText:
      "Browse top colleges, get expert-curated recommendations, and secure your admission with ease.",
  },
  {
    headline: "Find your ",
    highlight: "Perfect College",
    bodyText:
      "Get personalized recommendations to discover the best college that matches your goals.",
  },
];

export default function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const goToSlide = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = 337 + 8; // card width + gap
      const scrollPosition = index * cardWidth;
      carouselRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const scrollLeft = carouselRef.current.scrollLeft;
      const cardWidth = 337 + 8; // card width + gap
      const newIndex = Math.round(scrollLeft / cardWidth);
      setCurrentSlide(newIndex);
    }
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('scroll', handleScroll);
      return () => carousel.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div className={styles.onboarding}>
      <div
        ref={carouselRef}
        className={styles.carouselTrack}
      >
        {onboardingData.map((slide, index) => (
          <div key={index} className={styles.card}>
            <h4 className={styles.headline}>
              {slide.headline.split(slide.highlight)[0]}
              <span className={styles.highlight}>{slide.highlight}</span>
              {slide.headline.split(slide.highlight)[1]}
            </h4>
            <p className={styles.bodyText}>{slide.bodyText}</p>
          </div>
        ))}
      </div>
      <div className={styles.pagination}>
        {onboardingData.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${
              currentSlide === index ? styles.active : ""
            }`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
