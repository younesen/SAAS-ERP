"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./features.module.scss";
import { Section } from "../../content/models/content.types";

const CAROUSSEL_SIZE = 9;
const PIVOT_INDEX = (CAROUSSEL_SIZE - 1) / 2;

const Features = ({ section }: { section: Section }) => {
  const defaultActiveIndex = section.subsections.findIndex(
    (subsection) => subsection.name === "Contact"
  );

  const [activeButton, setActiveButton] = useState<number | null>(
    defaultActiveIndex
  );
  const [visibleRange, setVisibleRange] = useState<[number, number]>([
    0,
    CAROUSSEL_SIZE,
  ]);


  const extendedIndex = (index: number, length: number) => {
    return ((index % length) + length) % length;
  };

  const handleButtonClick = (index: number) => {
    const newIndex = extendedIndex(index, section.subsections.length);
    setActiveButton(newIndex);
    setVisibleRange([newIndex - PIVOT_INDEX, newIndex + PIVOT_INDEX + 1]);
  };


  const visibleItems = Array.from({ length: CAROUSSEL_SIZE }, (_, i) => {
    const realIndex = extendedIndex(visibleRange[0] + i, section.subsections.length);
    return section.subsections[realIndex];
  });

  return (
    <section className={styles["features-section"]} id="features">
      <div className="container">
        <div className={styles["features-header"]}>
          <h2>{section.title?.def}</h2>
          <p>{section.subtitle?.def}</p>
        </div>

        <div className={styles["button-group"]}>
          {visibleItems.map((subsection, index) => {
            const actualIndex = extendedIndex(visibleRange[0] + index, section.subsections.length);
            const zoom = Math.exp(-0.125 * Math.abs(PIVOT_INDEX - index));
            const opacity = zoom;

            return (
              <button
                key={actualIndex}
                className={`${styles["button"]} ${
                  activeButton === actualIndex ? styles.active : ""
                }`}
                onClick={() => handleButtonClick(actualIndex)}
                style={{ zoom, opacity }}
              >
                <i className={`${styles["button-icon"]} ${subsection.icon}`}></i>
                <span className={styles["button-text"]}>{subsection.name}</span>
              </button>
            );
          })}
        </div>

  
        {activeButton !== null && section.subsections[activeButton] && (
          <motion.div
            className={styles["features-dynamic-content"]}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <div className={styles["text-content"]}>
              <p>{section.subsections[activeButton].content?.def}</p>
            </div>
            <div className={styles["image-content"]}>
              <Image
                src={
                  section.subsections[activeButton].imageUrl || "/default-image.jpg"
                }
                alt={`Image for ${section.subsections[activeButton].name}`}
                width={800}
                height={500}
                quality={90}
                layout="responsive"
                className={styles["feature-image"]}
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Features;
