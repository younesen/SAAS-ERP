"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './nav-bar.module.scss'; 
import { Section } from '../../content/models/content.types';
import { FaChevronDown, FaUser, FaSignInAlt, FaUserPlus } from 'react-icons/fa'; 

const Navbar = ({ sections, user }: { sections: Section[], user?: { name: string, email: string } }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const pathname = usePathname(); 
  const router = useRouter();

  const breadcrumbs = pathname
    .split('/')
    .filter(Boolean)
    .map((crumb, index, array) => {
      const path = `/${array.slice(0, index + 1).join('/')}`;
      return { name: crumb, path };
    });

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleUserMenu = () => setShowUserMenu(!showUserMenu);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {    
    e.preventDefault();
    console.log('Search query:', searchQuery);
  };

  const handleSignIn = () => {
    router.push('/signin');
  };

  const handleSignUp = () => {
    router.push('/signup');
  };

  const handleDemoRequest = () => {
    router.push('/demo-request');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          <Link href="/">
            <span className={styles.logoText}>PrizyDoc</span>
            <span className={styles.logoBadge}>ERP</span>
          </Link>
        </div>

        {/* Menu Items */}
        <ul className={`${styles.menu} ${isOpen ? styles.open : ''}`}> 
          {sections
            .filter(s => !!s.label)
            .map((s, i) => (
              <li key={s.name + i}>
                <Link href={'#' + s.name} onClick={() => setIsOpen(false)}>
                  {s.label.def}
                </Link>
                <FaChevronDown height={10} className={styles['nav-chevron']} />
              </li>
            ))}
        </ul>

        {/* Actions Container */}
        <div className={styles.actionsContainer}>

          {/* User State */}
          {user ? (
            <div className={styles.userMenuContainer}>
              <button 
                className={styles.userButton}
                onClick={toggleUserMenu}
                aria-label="User menu"
                aria-expanded={showUserMenu}
              >
                <FaUser className={styles.userIcon} />
                <span className={styles.userName}>{user.name.split(' ')[0]}</span>
                <FaChevronDown className={styles.userChevron} />
              </button>
              
              {showUserMenu && (
                <div className={styles.userDropdown}>
                  <div className={styles.userInfo}>
                    <p className={styles.userEmail}>{user.email}</p>
                  </div>
                  <div className={styles.userDropdownMenu}>
                    <Link href="/dashboard" className={styles.dropdownItem}>
                      Dashboard
                    </Link>
                    <Link href="/profile" className={styles.dropdownItem}>
                      My Profile
                    </Link>
                    <Link href="/settings" className={styles.dropdownItem}>
                      Settings
                    </Link>
                    <div className={styles.dropdownDivider}></div>
                    <button 
                      className={`${styles.dropdownItem} ${styles.logoutItem}`}
                      onClick={() => console.log('Logout')}
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.authContainer}>
              {/* Sign In Button */}
              <button 
                className={styles.signInButton}
                onClick={handleSignIn}
                aria-label="Sign In"
              >
                <FaSignInAlt className={styles.buttonIcon} />
                <span>Sign In</span>
              </button>

              {/* Sign Up Button */}
              <button 
                className={styles.signUpButton}
                onClick={handleSignUp}
                aria-label="Sign Up"
              >
                <FaUserPlus className={styles.buttonIcon} />
                <span>Get Started</span>
              </button>
            </div>
          )}
        </div>

        {/* Hamburger Icon */}
        <button 
          className={styles.hamburger} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <svg
            className={styles.hamburgerIcon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            ></path>
          </svg>
        </button>
      </div>

      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        {breadcrumbs.map((crumb, index) => (
          <span key={crumb.path}>
            <Link href={crumb.path}>{crumb.name}</Link>
            {index < breadcrumbs.length - 1 && ' > '}
          </span>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;