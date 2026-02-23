"use client";

import React from 'react';
import { Section } from "../../content/models/content.types";
import styles from './use-cases-section.module.scss';

interface UseCasesSectionProps {
  section: Section;
}

const UseCasesSection: React.FC<UseCasesSectionProps> = ({ section }) => {
  return (
    <section className={styles['use-cases-section']} id="use-cases">
      <div className={styles.container}>
        <div className={styles['section-header']}>
          <div className={styles['header-badge']}>
            <span>🏢 CAS D'UTILISATION PAR MÉTIER</span>
          </div>
          <h2>{section.title?.fr}</h2>
          <p>{section.subtitle?.fr}</p> 
        </div>

        <div className={styles['use-cases-grid']}>
          {section.subsections.map((useCase, index) => (
            <div key={index} className={styles['use-case-card']}>
              <div className={styles['card-header']}>
                <div className={styles['sector-icon']}>
                  {useCase.title?.fr.split(' ')[0]}
                </div>
                <div>
                  <h3 className={styles['sector-title']}>
                    {useCase.title?.fr.replace(/^[^a-zA-Z0-9]*\s/, '')}
                  </h3>
                  <p className={styles['sector-description']}>
                    {useCase.content?.fr}
                  </p>
                </div>
              </div>

              <div className={styles['features-list']}>
                {useCase.description?.fr.split('\n').map((feature, featureIndex) => (
                  <div key={featureIndex} className={styles['feature-item']}>
                    <span className={styles['feature-bullet']}>•</span>
                    <span>{feature.replace('• ', '')}</span>
                  </div>
                ))}
              </div>

              <div className={styles['card-decoration']}>
                <div className={styles['decoration-dot']}></div>
                <div className={styles['decoration-dot']}></div>
                <div className={styles['decoration-dot']}></div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles['section-footer']}>
          <p>{section.content?.fr}</p>
        </div>
      </div> 
    </section>
  );
};

export default UseCasesSection;