"use client";

import Link from 'next/link';
import { Section } from '../content/models/content.types';
import styles from './pricing.module.scss';

interface PricingProps {
    section: Section;
}

const Pricing = ({ section }: PricingProps) => {
    return (
        <section className={styles['pricing-section']} id="pricing">
            <div className="container">
                {/* Header */}
                <div className={styles['pricing-header']}>
                    <h2>{section.title?.fr}</h2>
                    <p className={styles['subtitle']}>{section.subtitle?.fr}</p>
                </div>

                {/* Description */}
                <div className={styles['pricing-description']}>
                    <p className={styles['summary']}>{section.summary?.fr}</p>
                    <p className={styles['content']}>{section.content?.fr}</p>
                </div>

                {/* Pricing Cards */}
                <div className={styles['pricing-cards']}>
                    {section.subsections?.map((plan, index) => (
                        <div 
                            key={`${plan.name}-${index}`} 
                            className={`${styles['card']} ${styles[plan.name] || ''}`}
                        >
                            <div className={styles['card-header']}>
                                <h3>{plan.title?.fr}</h3>
                                {plan.subtitle && (
                                    <p className={styles['plan-price']}>{plan.subtitle.fr}</p>
                                )}
                            </div>
                            
                            <div className={styles['card-content']}>
                                {plan.content?.fr && (
                                    <p className={styles['plan-description']}>{plan.content.fr}</p>
                                )}
                                
                                {plan.description?.fr && (
                                    <div className={styles['features']}>
                                        {plan.description.fr.split('\n').map((feature, idx) => {
                                            const cleanFeature = feature.trim();
                                            if (!cleanFeature) return null;
                                            
                                            return (
                                                <div key={idx} className={styles['feature']}>
                                                    <span className={styles['feature-icon']}>✓</span>
                                                    <span>{cleanFeature.replace('• ', '')}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                            
                            <div className={styles['card-actions']}>
                                {plan.callToActions?.map((cta) => (
                                    <Link
                                        key={cta.name}
                                        href={cta.url}
                                        className={`${styles['cta-button']} ${styles[`${cta.name}-button`] || ''}`}
                                        aria-label={`Souscrire au plan ${plan.title?.fr}`}
                                    >
                                        {cta.text.fr}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;