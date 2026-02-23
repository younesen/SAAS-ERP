'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './signin.module.scss';
import { 
  FaEnvelope, 
  FaLock, 
  FaArrowRight, 
  FaEye, 
  FaEyeSlash,
  FaShieldAlt,
  FaUser,
  FaGoogle,
  FaMicrosoft
} from 'react-icons/fa';

export default function SignIn() {
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '',
    rememberMe: false 
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const successTimeoutRef = useRef(null);
  const router = useRouter();

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));

    // Clear error for this field
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    return newErrors;
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  const validationErrors = validateForm();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

   try {
    setLoading(true);
    const response = await fetch('/api/auth', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: formData.email, password: formData.password })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message);

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      window.location.href = data.redirectTo; // Redirige vers ERPnext
    }, 1500);
  } catch (error) {
    setErrors({ submit: error.message });
  } finally {
    setLoading(false);
  }
};

  const handleForgotPassword = () => {
    router.push('/forgot-password');
  };

  const handleDemoLogin = () => {
    setFormData({
      email: 'demo@prizydoc.com',
      password: 'demo12345',
      rememberMe: false
    });
  };

  const handleGoogleSignIn = () => {
    console.log('Google sign in clicked');
    // Implement Google OAuth
  };

  const handleMicrosoftSignIn = () => {
    console.log('Microsoft sign in clicked');
    // Implement Microsoft OAuth
  };

  return (
    <div className={styles.container}>
      <div className={styles.backgroundPattern}></div>
      
      {/* Success Message Overlay */}
      {showSuccess && (
        <div className={styles.successOverlay}>
          <div className={styles.successModal}>
            <div className={styles.successIcon}>
              <FaUser />
            </div>
            <h3 className={styles.successTitle}>Welcome Back!</h3>
            <p className={styles.successText}>Sign in successful. Redirecting to your dashboard...</p>
          </div>
        </div>
      )}
      
      <div className={styles.card}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.logo}>
            <FaShieldAlt className={styles.logoIcon} />
            <span className={styles.logoText}>PrizyDoc</span>
            <span className={styles.logoBadge}>ERP</span>
          </div>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>
            Sign in to access your ERP dashboard and manage your business
          </p>
        </div>

        {/* Demo Login Button */}
        <button 
          onClick={handleDemoLogin}
          className={styles.demoButton}
        >
          <FaUser className={styles.demoIcon} />
          <span>Try Demo Account</span>
        </button>

        {/* Divider */}
        <div className={styles.divider}>
          <span className={styles.dividerText}>or sign in with email</span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Email */}
          <div className={styles.inputGroup}>
            <label htmlFor="email" className={styles.label}>
              <FaEnvelope className={styles.inputIcon} />
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className={`${styles.input} ${errors.email ? styles.errorInput : ''}`}
              placeholder="john@company.com"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
            {errors.email && (
              <span className={styles.errorText}>{errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div className={styles.inputGroup}>
            <div className={styles.passwordHeader}>
              <label htmlFor="password" className={styles.label}>
                <FaLock className={styles.inputIcon} />
                Password
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className={styles.forgotPassword}
              >
                Forgot password?
              </button>
            </div>
            <div className={styles.passwordWrapper}>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                className={`${styles.input} ${styles.passwordInput} ${errors.password ? styles.errorInput : ''}`}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className={styles.passwordToggle}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && (
              <span className={styles.errorText}>{errors.password}</span>
            )}
          </div>

          {/* Remember Me */}
          <div className={styles.checkboxGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                id="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className={styles.checkbox}
              />
              <span className={styles.checkboxCustom}></span>
              <span className={styles.checkboxText}>
                Remember me on this device
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            <span>{loading ? 'Signing In...' : 'Sign In to Dashboard'}</span>
            {!loading && <FaArrowRight className={styles.buttonIcon} />}
          </button>

          {errors.submit && (
            <div className={styles.submitError}>{errors.submit}</div>
          )}
        </form>

        {/* Divider */}
        <div className={styles.divider}>
          <span className={styles.dividerText}>or continue with</span>
        </div>


<div className={styles.socialSignup}>
  <button type="button" className={styles.googleButton} onClick={handleGoogleSignIn}>
    <svg className={styles.googleIcon} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
    <span>Google</span>
  </button>
  
  <button type="button" className={styles.microsoftButton} onClick={handleMicrosoftSignIn}>
    <svg className={styles.microsoftIcon} viewBox="0 0 23 23">
      <path fill="#f35325" d="M1 1h10v10H1z"/>
      <path fill="#81bc06" d="M12 1h10v10H12z"/>
      <path fill="#05a6f0" d="M1 12h10v10H1z"/>
      <path fill="#ffba08" d="M12 12h10v10H12z"/>
    </svg>
    <span>Microsoft</span>
  </button>
</div>

        {/* Footer */}
        <div className={styles.footer}>
          <p className={styles.footerText}>
            Don&apos;t have an account?{' '}
            <Link href="/signup" className={styles.signUpLink}>
              Sign up for free
            </Link>
          </p>
          <p className={styles.disclaimer}>
            By signing in, you agree to our{' '}
            <Link href="/terms" className={styles.footerLink}>Terms</Link>{' '}
            and{' '}
            <Link href="/privacy" className={styles.footerLink}>Privacy Policy</Link>
          </p>
        </div>

        {/* Security Info */}
        <div className={styles.securityInfo}>
          <FaShieldAlt className={styles.securityIcon} />
          <span>Your data is secured with enterprise-grade encryption</span>
        </div>
      </div>
    </div>
  );
}