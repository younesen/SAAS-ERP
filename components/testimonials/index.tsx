"use client"; // Ensure client-side rendering

import { useState, useEffect } from 'react';
import { Section } from '../content/models/content.types'; // Adjust this path as necessary
import styles from './testimonials.module.scss'; // Import the SCSS module

const Testimonials = ({ section }: { section: Section }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        if (section?.testimonials?.length > 0) {
            const interval = setInterval(() => {
                setCurrentSlide((prevSlide) => (prevSlide + 1) % section.testimonials.length);
            }, 5000); // Auto-scroll every 5 seconds

            return () => clearInterval(interval); 
        }
    }, [section?.testimonials?.length]);

    if (!section || !section.testimonials) {
        return null; // Handle case where section or testimonials is missing
    }

    return (
        <section className={styles.testimonialsSection} id="testimonials">
            <div className={`${styles.container}`}>
                {/* Header */}
                <h2 className={styles.title}>{section.title?.def}</h2>
                <h3 className={styles.subtitle}>{section.subtitle?.def}</h3>

                {/* Description */}
                <p className={styles.description}>
                    {section.description?.def}
                </p>

                {/* Testimonial Slider */}
                <div className={styles.sliderWrapper}>
                    <div className={styles.sliderContent} style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                        {section.testimonials.map((testimonial, index) => (
                            <div key={index} className={styles.slide}>
                                <blockquote className={styles.testimonialText}>“{testimonial.content?.def}”</blockquote>
                                <p className={styles.testimonialAuthor}>– {testimonial.name}</p>
                            </div>
                        ))}
                    </div>

                    {/* Navigation buttons */}
                    <div className={styles.navButtonLeft}>
                        <button
                            onClick={() => setCurrentSlide((prev) => (prev === 0 ? section.testimonials.length - 1 : prev - 1))}
                            className={styles.navButton}
                        >
                            &lt;
                        </button>
                    </div>
                    <div className={styles.navButtonRight}>
                        <button
                            onClick={() => setCurrentSlide((prev) => (prev + 1) % section.testimonials.length)}
                            className={styles.navButton}
                        >
                            &gt;
                        </button>
                    </div>
                </div>

                {/* CTA Button */}
                <button className={styles.ctaButton}>
                    {section.callToActions?.[0]?.text?.def || "Lire plus de témoignages"}
                </button>
            </div>
        </section>
    );
};

export default Testimonials;
