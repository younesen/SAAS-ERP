"use client"; // Make sure this component is rendered on the client-side

import { useEffect, useState } from "react";
import Link from 'next/link';
import { motion } from 'framer-motion'; // Import framer-motion for client-side animations
import { Section } from "../../content/models/content.types";
import styles from './hero.module.scss'; // Import the SCSS module

const Hero = ({ section }: { section: Section }) => {
  // Find the video slide
  const videoSlide = section.subsections?.find(slide => slide.visual.type === 'video');

  return (
    <section className={styles.hero} id="/">
      {/* Slider */} 
      <div className={styles.slider}>
        {videoSlide && ( 
          <div className={styles.active}>
            <video
              src={videoSlide.visual.url}
              autoPlay
              loop
              muted
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      {/* Centered Text on the Left */}
      <motion.div
        className={styles.textContainer}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>{section.title?.def}</h1>
        <h2>{section.subtitle?.def}</h2>
 
        {/* Paragraphs */}
        <p>{section.description?.def}</p>
        <p>{section.summary?.def}</p>

        {/* CTA Buttons */}
        <div className={styles.ctaButtons}>
          {section.callToActions?.map((cta) => (
            <Link
              key={cta.name}
              href={cta.url}
              className="bg-gray-900 text-white py-3 px-6 rounded-md hover:bg-white hover:text-gray-900 transition duration-300"
            >
              {cta.text?.def}
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
