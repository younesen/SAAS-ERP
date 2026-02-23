'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './signup.module.scss';
import { 
  FaUser, 
  FaEnvelope, 
  FaLock, 
  FaBuilding, 
  FaCheck, 
  FaArrowRight,
  FaShieldAlt 
} from 'react-icons/fa';

export default function SignUp() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    phoneNumber: '',
    agreeToTerms: false,
    newsletter: true
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const router = useRouter();

  const validatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    setPasswordStrength(strength);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

    // Validate password strength
    if (id === 'password') {
      validatePasswordStrength(value);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    return newErrors;
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const validationErrors = validateForm();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  try {
    setLoading(true);
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: formData.fullName,
        email: formData.email,
        password: formData.password,
        companyName: formData.companyName,
        occupation: formData.phoneNumber || ''
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    // Afficher message de succès
    const msg = document.createElement('div');
    msg.className = styles.successMessage;
    msg.textContent = 'Compte créé ! Redirection...';
    document.body.appendChild(msg);

    setTimeout(() => {
      msg.remove();
      window.location.href = data.redirectTo;
    }, 2000);
  } catch (error) {
    setErrors({ submit: error.message });
  } finally {
    setLoading(false);
  }
};
  return (
    <div className={styles.container}>
      <div className={styles.backgroundPattern}></div>
      
      <div className={styles.card}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.logo}>
            <FaShieldAlt className={styles.logoIcon} />
            <span className={styles.logoText}>PrizyDoc</span>
            <span className={styles.logoBadge}>ERP</span>
          </div>
          <h1 className={styles.title}>Create Your Account</h1>
          <p className={styles.subtitle}>
            Start your 14-day free trial. No credit card required.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            {/* Full Name */}
            <div className={styles.inputGroup}>
              <label htmlFor="fullName" className={styles.label}>
                <FaUser className={styles.inputIcon} />
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                className={`${styles.input} ${errors.fullName ? styles.errorInput : ''}`}
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && (
                <span className={styles.errorText}>{errors.fullName}</span>
              )}
            </div>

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
              />
              {errors.email && (
                <span className={styles.errorText}>{errors.email}</span>
              )}
            </div>

            {/* Company Name */}
            <div className={styles.inputGroup}>
              <label htmlFor="companyName" className={styles.label}>
                <FaBuilding className={styles.inputIcon} />
                Company Name
              </label>
              <input
                type="text"
                id="companyName"
                className={`${styles.input} ${errors.companyName ? styles.errorInput : ''}`}
                placeholder="Your Company LLC"
                value={formData.companyName}
                onChange={handleChange}
              />
              {errors.companyName && (
                <span className={styles.errorText}>{errors.companyName}</span>
              )}
            </div>

            {/* Phone Number (Optional) */}
            <div className={styles.inputGroup}>
              <label htmlFor="phoneNumber" className={styles.label}>
                Phone Number <span className={styles.optional}>(Optional)</span>
              </label>
              <input
                type="tel"
                id="phoneNumber"
                className={styles.input}
                placeholder="+1 (555) 123-4567"
                value={formData.phoneNumber}
                onChange={handleChange}
              />
            </div>

            {/* Password */}
            <div className={styles.inputGroup}>
              <label htmlFor="password" className={styles.label}>
                <FaLock className={styles.inputIcon} />
                Password
              </label>
              <input
                type="password"
                id="password"
                className={`${styles.input} ${errors.password ? styles.errorInput : ''}`}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
              
              {/* Password Strength Indicator */}
              <div className={styles.passwordStrength}>
                <div className={styles.strengthMeter}>
                  {[1, 2, 3, 4, 5].map((index) => (
                    <div 
                      key={index}
                      className={`${styles.strengthBar} ${
                        index <= passwordStrength ? styles[`strength${passwordStrength}`] : ''
                      }`}
                    />
                  ))}
                </div>
                <div className={styles.strengthText}>
                  {passwordStrength === 0 && 'Enter a password'}
                  {passwordStrength === 1 && 'Very weak'}
                  {passwordStrength === 2 && 'Weak'}
                  {passwordStrength === 3 && 'Fair'}
                  {passwordStrength === 4 && 'Good'}
                  {passwordStrength === 5 && 'Strong'}
                </div>
              </div>

              {/* Password Requirements */}
              <div className={styles.passwordRequirements}>
                <div className={`${styles.requirement} ${formData.password.length >= 8 ? styles.requirementMet : ''}`}>
                  <FaCheck /> At least 8 characters
                </div>
                <div className={`${styles.requirement} ${/[A-Z]/.test(formData.password) ? styles.requirementMet : ''}`}>
                  <FaCheck /> One uppercase letter
                </div>
                <div className={`${styles.requirement} ${/[0-9]/.test(formData.password) ? styles.requirementMet : ''}`}>
                  <FaCheck /> One number
                </div>
              </div>
            </div>

            {/* Confirm Password */}
            <div className={styles.inputGroup}>
              <label htmlFor="confirmPassword" className={styles.label}>
                <FaLock className={styles.inputIcon} />
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                className={`${styles.input} ${errors.confirmPassword ? styles.errorInput : ''}`}
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && (
                <span className={styles.errorText}>{errors.confirmPassword}</span>
              )}
            </div>
          </div>

          {/* Checkboxes */}
          <div className={styles.checkboxGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                id="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className={styles.checkbox}
              />
              <span className={styles.checkboxCustom}></span>
              <span className={styles.checkboxText}>
                I agree to the{' '}
                <Link href="/terms" className={styles.checkboxLink}>
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className={styles.checkboxLink}>
                  Privacy Policy
                </Link>
              </span>
            </label>
            {errors.agreeToTerms && (
              <span className={styles.errorText}>{errors.agreeToTerms}</span>
            )}
          </div>

          <div className={styles.checkboxGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                id="newsletter"
                checked={formData.newsletter}
                onChange={handleChange}
                className={styles.checkbox}
              />
              <span className={styles.checkboxCustom}></span>
              <span className={styles.checkboxText}>
                Send me product updates, tips, and offers via email
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            <span>{loading ? 'Creating Account...' : 'Start Free Trial'}</span>
            {!loading && <FaArrowRight className={styles.buttonIcon} />}
          </button>

          {errors.submit && (
            <div className={styles.submitError}>{errors.submit}</div>
          )}
        </form>

        {/* Divider */}
        <div className={styles.divider}>
          <span className={styles.dividerText}>or</span>
        </div>

        {/* Social Signup */}
        <div className={styles.socialSignup}>
          <button type="button" className={styles.googleButton}>
            <svg className={styles.googleIcon} viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>
          
          <button type="button" className={styles.microsoftButton}>
            <svg className={styles.microsoftIcon} viewBox="0 0 23 23">
              <path fill="#f35325" d="M1 1h10v10H1z"/>
              <path fill="#81bc06" d="M12 1h10v10H12z"/>
              <path fill="#05a6f0" d="M1 12h10v10H1z"/>
              <path fill="#ffba08" d="M12 12h10v10H12z"/>
            </svg>
            Continue with Microsoft
          </button>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <p className={styles.footerText}>
            Already have an account?{' '}
            <Link href="/signin" className={styles.signInLink}>
              Sign in here
            </Link>
          </p>
          <p className={styles.disclaimer}>
            By signing up, you agree to our 14-day free trial. You can cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
}