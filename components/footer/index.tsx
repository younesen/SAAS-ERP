import React from 'react';
import Link from 'next/link';
import { FatFooter } from '../content/models/content.types';
import { FaFacebook, FaLinkedin, FaTwitter } from 'react-icons/fa'; // Import icons
import styles from './footer.module.scss'; // Import the SCSS module

const Footer = ({ fatFooter }: { fatFooter: FatFooter }) => { 
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Social Media Links with Icons */}
                <div className={styles.socialLinks}>
                    <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={styles.socialLink}>
                        <FaFacebook className={styles.icon} />
                        <span className={styles.socialText}>Facebook</span>
                    </a>
                    <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialLink}>
                        <FaLinkedin className={styles.icon} />
                        <span className={styles.socialText}>LinkedIn</span>
                    </a>
                    <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className={styles.socialLink}>
                        <FaTwitter className={styles.icon} />
                        <span className={styles.socialText}>Twitter</span>
                    </a>
                </div>

                {/* Container for Contact Information and Legal Links */}
                <div className={styles.contactLegalContainer}>
                    

                    {/* Legal Links */}
                    <div className={styles.legalLinks}>
                        <ul className={styles.linkList}>
                            <li>
                                <Link href="/mentions-legales" className={styles.link}>Mentions légales</Link>
                            </li>
                            <li>
                                <Link href="/politique-de-confidentialite" className={styles.link}>Politique de confidentialité</Link>
                            </li>
                            <li>
                                <Link href="/cgu" className={styles.link}>CGU</Link>
                            </li>
                            <li>
                                <Link href="/contact" className={styles.link}>Contact Us</Link>
                            </li>
                      
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
