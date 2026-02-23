"use client";
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styles from './features.module.scss'; // Adjust the path based on your project structure

interface CustomButtonProps {
  isActive: boolean;
  icon: any; // FontAwesome icon type
  text: string;
  onClick: () => void;
}

const CustomButton: React.FC<CustomButtonProps> = ({ isActive, icon, text, onClick }) => {
  return (
    <button
      className={`${isActive ? styles.active : ''} ${styles.button}`} // Ensure button styles are included
      onClick={onClick}
    >
      <FontAwesomeIcon icon={icon} className={styles['button-icon']} />
      <span className={styles['button-text']}>{text}</span>
    </button>
  );
};

export default CustomButton;
