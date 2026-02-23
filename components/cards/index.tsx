"use client";  

import React, { useState } from 'react';  
import Image from 'next/image';
import Link from 'next/link'; 
import styles from './cards.module.scss';   
import { Section } from '../../content/models/content.types';

 
const Cards = ({ section }: { section: Section }) => { 

    return (
        <section className={styles['features-section']} id="features">
            {/* Content */}
            <div className="container">
            
            
            {/* Header */}
            <div className={styles['features-header']}>
                    <h2>{section.title?.def}</h2>
                    <p>{section.subtitle?.def}</p>
                 
                </div>

              
                {/* Features Grid */}
                <div className={styles['features-grid']}>
                    {section.subsections?.map((feature) => (
                        <div key={feature.name} className={styles['feature-card']}>
                            {/* Move text above the image here as well */}
                            <div className={styles['text-over-image']}>
                                <h3>{feature.title?.def}</h3>
                                <p>{feature.content?.def}</p>
                            </div>
                            {/* Image is now below the text */}
                            <Image
                                src={feature.imageUrl || "/default-image.jpg"}  // Use imageUrl
                                alt={feature.title?.def || feature.name}
                                width={800} // Set a larger width
                                height={500} // Set a larger height
                                className={styles['feature-image']} // Add class for styling
                            />
                            {feature.callToActions?.map((ca) => (
                                <Link key={ca.name} href={ca.url}>
                                    <button className={styles['cta-button']}>
                                        {ca.text?.def}
                                    </button>
                                </Link>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Cards;
