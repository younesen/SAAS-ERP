'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './payment.module.scss';
import { 
  FaCreditCard, 
  FaPaypal, 
  FaApplePay, 
  FaGooglePay,
  FaAmazonPay,
  FaShieldAlt,
  FaLock,
  FaCheckCircle,
  FaArrowLeft,
  FaArrowRight,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaCcDiscover,
  FaCcPaypal,
  FaBitcoin
} from 'react-icons/fa';
import { SiKlarna, SiAfterpay, SiAlipay, SiWechat } from 'react-icons/si';

interface PlanDetails {
  name: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  features: string[];
}

export default function PaymentPage() {
  const router = useRouter();
  const [step, setStep] = useState<'details' | 'payment' | 'confirmation'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'apple' | 'google' | 'amazon' | 'crypto' | 'klarna' | 'afterpay'>('card');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  // Plan details - à récupérer de votre contexte/state
  const [selectedPlan, setSelectedPlan] = useState<PlanDetails>({
    name: 'Business Plan',
    price: 99,
    currency: '€',
    interval: 'month',
    features: [
      'CRM & Sales Automation',
      'Accounting & Finance',
      'Inventory Management',
      'Up to 20 users',
      'Advanced analytics',
      'Priority support'
    ]
  });

  // États pour le formulaire de carte
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    saveCard: false
  });

  // États pour l'adresse de facturation
  const [billingAddress, setBillingAddress] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'FR',
    vatNumber: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);

  // Méthodes de paiement disponibles
  const paymentMethods = [
    { id: 'card', name: 'Credit Card', icon: FaCreditCard, description: 'Visa, Mastercard, Amex' },
    { id: 'paypal', name: 'PayPal', icon: FaPaypal, description: 'Pay with PayPal' },
    { id: 'apple', name: 'Apple Pay', icon: FaApplePay, description: 'Pay with Apple' },
    { id: 'google', name: 'Google Pay', icon: FaGooglePay, description: 'Pay with Google' },
    { id: 'amazon', name: 'Amazon Pay', icon: FaAmazonPay, description: 'Pay with Amazon' },
    { id: 'klarna', name: 'Klarna', icon: SiKlarna, description: 'Pay in 4 installments' },
    { id: 'afterpay', name: 'Afterpay', icon: SiAfterpay, description: 'Pay later' },
    { id: 'crypto', name: 'Crypto', icon: FaBitcoin, description: 'BTC, ETH, USDT' }
  ];

  // Cartes acceptées
  const acceptedCards = [
    { id: 'visa', icon: FaCcVisa },
    { id: 'mastercard', icon: FaCcMastercard },
    { id: 'amex', icon: FaCcAmex },
    { id: 'discover', icon: FaCcDiscover }
  ];

  // Pays
  const countries = [
    { code: 'FR', name: 'France' },
    { code: 'DE', name: 'Germany' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'US', name: 'United States' },
    { code: 'CA', name: 'Canada' },
    { code: 'ES', name: 'Spain' },
    { code: 'IT', name: 'Italy' },
    { code: 'NL', name: 'Netherlands' },
    { code: 'BE', name: 'Belgium' },
    { code: 'CH', name: 'Switzerland' }
  ];

  // Formatage du numéro de carte
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  // Formatage de la date d'expiration
  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value, type, checked } = e.target;
    let formattedValue = value;

    if (id === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (id === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    }

    setCardDetails(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : formattedValue
    }));

    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setBillingAddress(prev => ({ ...prev, [id]: value }));

    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const validateBillingAddress = () => {
    const newErrors: Record<string, string> = {};

    if (!billingAddress.firstName) newErrors.firstName = 'First name is required';
    if (!billingAddress.lastName) newErrors.lastName = 'Last name is required';
    if (!billingAddress.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingAddress.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!billingAddress.address) newErrors.address = 'Address is required';
    if (!billingAddress.city) newErrors.city = 'City is required';
    if (!billingAddress.postalCode) newErrors.postalCode = 'Postal code is required';
    if (!billingAddress.country) newErrors.country = 'Country is required';

    return newErrors;
  };

  const validateCardDetails = () => {
    const newErrors: Record<string, string> = {};

    if (!cardDetails.cardNumber.replace(/\s/g, '')) {
      newErrors.cardNumber = 'Card number is required';
    } else if (cardDetails.cardNumber.replace(/\s/g, '').length < 16) {
      newErrors.cardNumber = 'Invalid card number';
    }

    if (!cardDetails.cardName) newErrors.cardName = 'Cardholder name is required';

    if (!cardDetails.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    } else {
      const [month, year] = cardDetails.expiryDate.split('/');
      const expiry = new Date(2000 + parseInt(year), parseInt(month) - 1);
      if (expiry < new Date()) {
        newErrors.expiryDate = 'Card has expired';
      }
    }

    if (!cardDetails.cvv) {
      newErrors.cvv = 'CVV is required';
    } else if (cardDetails.cvv.length < 3) {
      newErrors.cvv = 'Invalid CVV';
    }

    return newErrors;
  };

  const handlePromoCode = () => {
    if (promoCode.toUpperCase() === 'LAUNCH20') {
      setDiscount(20);
      setPromoApplied(true);
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.promo;
        return newErrors;
      });
    } else {
      setErrors({ promo: 'Invalid promo code' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (step === 'details') {
      const billingErrors = validateBillingAddress();
      if (Object.keys(billingErrors).length > 0) {
        setErrors(billingErrors);
        return;
      }
      setStep('payment');
    } else if (step === 'payment') {
      if (paymentMethod === 'card') {
        const cardErrors = validateCardDetails();
        if (Object.keys(cardErrors).length > 0) {
          setErrors(cardErrors);
          return;
        }
      }

      setProcessing(true);
      
      // Simulation de paiement
      setTimeout(() => {
        setProcessing(false);
        setSuccess(true);
        setStep('confirmation');
      }, 2000);
    }
  };

  const getTotalPrice = () => {
    const subtotal = selectedPlan.price;
    const discountAmount = (subtotal * discount) / 100;
    return {
      subtotal,
      discount: discountAmount,
      total: subtotal - discountAmount
    };
  };

  if (step === 'confirmation') {
    return (
      <div className={styles.container}>
        <div className={styles.confirmationCard}>
          <div className={styles.successAnimation}>
            <FaCheckCircle className={styles.successIcon} />
          </div>
          
          <h1 className={styles.confirmationTitle}>Payment Successful!</h1>
          <p className={styles.confirmationMessage}>
            Thank you for subscribing to {selectedPlan.name}. Your account has been upgraded.
          </p>

          <div className={styles.confirmationDetails}>
            <div className={styles.receipt}>
              <div className={styles.receiptHeader}>
                <h3>Order Receipt</h3>
                <span className={styles.receiptNumber}>#INV-2024-001</span>
              </div>
              
              <div className={styles.receiptContent}>
                <div className={styles.receiptRow}>
                  <span>{selectedPlan.name} - {selectedPlan.interval}ly</span>
                  <span>{selectedPlan.currency}{selectedPlan.price}</span>
                </div>
                {discount > 0 && (
                  <div className={styles.receiptRow}>
                    <span>Discount ({discount}%)</span>
                    <span className={styles.discount}>-{selectedPlan.currency}{getTotalPrice().discount}</span>
                  </div>
                )}
                <div className={styles.receiptTotal}>
                  <span>Total paid</span>
                  <span className={styles.totalAmount}>
                    {selectedPlan.currency}{getTotalPrice().total}
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.confirmationActions}>
              <Link href="/dashboard" className={styles.primaryButton}>
                Go to Dashboard
                <FaArrowRight />
              </Link>
              <button 
                onClick={() => router.push('/invoices/2024-001')}
                className={styles.secondaryButton}
              >
                Download Invoice
              </button>
            </div>
          </div>

          <p className={styles.confirmationEmail}>
            A confirmation email has been sent to {billingAddress.email}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.backgroundPattern}></div>
      
      <div className={styles.paymentLayout}>
        {/* Colonne de gauche - Formulaire */}
        <div className={styles.paymentForm}>
          <Link href="/pricing" className={styles.backLink}>
            <FaArrowLeft />
            Back to Pricing
          </Link>

          <div className={styles.progressBar}>
            <div className={`${styles.progressStep} ${step === 'details' ? styles.active : styles.completed}`}>
              <span className={styles.stepNumber}>1</span>
              <span className={styles.stepLabel}>Billing Details</span>
            </div>
            <div className={`${styles.progressStep} ${step === 'payment' ? styles.active : ''}`}>
              <span className={styles.stepNumber}>2</span>
              <span className={styles.stepLabel}>Payment</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {step === 'details' ? (
              <>
                <div className={styles.section}>
                  <h2 className={styles.sectionTitle}>Billing Address</h2>
                  
                  <div className={styles.formGrid}>
                    <div className={styles.inputGroup}>
                      <label htmlFor="firstName">First Name</label>
                      <input
                        type="text"
                        id="firstName"
                        className={errors.firstName ? styles.error : ''}
                        value={billingAddress.firstName}
                        onChange={handleBillingChange}
                        placeholder="John"
                      />
                      {errors.firstName && <span className={styles.errorText}>{errors.firstName}</span>}
                    </div>

                    <div className={styles.inputGroup}>
                      <label htmlFor="lastName">Last Name</label>
                      <input
                        type="text"
                        id="lastName"
                        className={errors.lastName ? styles.error : ''}
                        value={billingAddress.lastName}
                        onChange={handleBillingChange}
                        placeholder="Doe"
                      />
                      {errors.lastName && <span className={styles.errorText}>{errors.lastName}</span>}
                    </div>
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      className={errors.email ? styles.error : ''}
                      value={billingAddress.email}
                      onChange={handleBillingChange}
                      placeholder="john@company.com"
                    />
                    {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="company">Company (Optional)</label>
                    <input
                      type="text"
                      id="company"
                      value={billingAddress.company}
                      onChange={handleBillingChange}
                      placeholder="Your Company LLC"
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="address">Street Address</label>
                    <input
                      type="text"
                      id="address"
                      className={errors.address ? styles.error : ''}
                      value={billingAddress.address}
                      onChange={handleBillingChange}
                      placeholder="123 Business Ave"
                    />
                    {errors.address && <span className={styles.errorText}>{errors.address}</span>}
                  </div>

                  <div className={styles.formGrid}>
                    <div className={styles.inputGroup}>
                      <label htmlFor="city">City</label>
                      <input
                        type="text"
                        id="city"
                        className={errors.city ? styles.error : ''}
                        value={billingAddress.city}
                        onChange={handleBillingChange}
                        placeholder="Paris"
                      />
                      {errors.city && <span className={styles.errorText}>{errors.city}</span>}
                    </div>

                    <div className={styles.inputGroup}>
                      <label htmlFor="postalCode">Postal Code</label>
                      <input
                        type="text"
                        id="postalCode"
                        className={errors.postalCode ? styles.error : ''}
                        value={billingAddress.postalCode}
                        onChange={handleBillingChange}
                        placeholder="75001"
                      />
                      {errors.postalCode && <span className={styles.errorText}>{errors.postalCode}</span>}
                    </div>
                  </div>

                  <div className={styles.formGrid}>
                    <div className={styles.inputGroup}>
                      <label htmlFor="country">Country</label>
                      <select
                        id="country"
                        className={errors.country ? styles.error : ''}
                        value={billingAddress.country}
                        onChange={handleBillingChange}
                      >
                        {countries.map(country => (
                          <option key={country.code} value={country.code}>
                            {country.name}
                          </option>
                        ))}
                      </select>
                      {errors.country && <span className={styles.errorText}>{errors.country}</span>}
                    </div>

                    <div className={styles.inputGroup}>
                      <label htmlFor="vatNumber">VAT Number (Optional)</label>
                      <input
                        type="text"
                        id="vatNumber"
                        value={billingAddress.vatNumber}
                        onChange={handleBillingChange}
                        placeholder="FR12345678901"
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.formActions}>
                  <button type="submit" className={styles.primaryButton}>
                    Continue to Payment
                    <FaArrowRight />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className={styles.section}>
                  <h2 className={styles.sectionTitle}>Payment Method</h2>
                  
                  <div className={styles.paymentMethods}>
                    {paymentMethods.map(method => (
                      <button
                        key={method.id}
                        type="button"
                        className={`${styles.paymentMethod} ${paymentMethod === method.id ? styles.selected : ''}`}
                        onClick={() => setPaymentMethod(method.id as any)}
                      >
                        <method.icon className={styles.methodIcon} />
                        <div className={styles.methodInfo}>
                          <span className={styles.methodName}>{method.name}</span>
                          <span className={styles.methodDescription}>{method.description}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className={styles.cardForm}>
                      <div className={styles.acceptedCards}>
                        {acceptedCards.map(CardIcon => (
                          <CardIcon.icon key={CardIcon.id} className={styles.cardIcon} />
                        ))}
                      </div>

                      <div className={styles.inputGroup}>
                        <label htmlFor="cardNumber">Card Number</label>
                        <input
                          type="text"
                          id="cardNumber"
                          className={`${styles.cardInput} ${errors.cardNumber ? styles.error : ''}`}
                          value={cardDetails.cardNumber}
                          onChange={handleCardChange}
                          placeholder="4242 4242 4242 4242"
                          maxLength={19}
                        />
                        {errors.cardNumber && <span className={styles.errorText}>{errors.cardNumber}</span>}
                      </div>

                      <div className={styles.inputGroup}>
                        <label htmlFor="cardName">Cardholder Name</label>
                        <input
                          type="text"
                          id="cardName"
                          className={errors.cardName ? styles.error : ''}
                          value={cardDetails.cardName}
                          onChange={handleCardChange}
                          placeholder="John Doe"
                        />
                        {errors.cardName && <span className={styles.errorText}>{errors.cardName}</span>}
                      </div>

                      <div className={styles.formGrid}>
                        <div className={styles.inputGroup}>
                          <label htmlFor="expiryDate">Expiry Date</label>
                          <input
                            type="text"
                            id="expiryDate"
                            className={`${styles.cardInput} ${errors.expiryDate ? styles.error : ''}`}
                            value={cardDetails.expiryDate}
                            onChange={handleCardChange}
                            placeholder="MM/YY"
                            maxLength={5}
                          />
                          {errors.expiryDate && <span className={styles.errorText}>{errors.expiryDate}</span>}
                        </div>

                        <div className={styles.inputGroup}>
                          <label htmlFor="cvv">CVV</label>
                          <input
                            type="text"
                            id="cvv"
                            className={`${styles.cardInput} ${errors.cvv ? styles.error : ''}`}
                            value={cardDetails.cvv}
                            onChange={handleCardChange}
                            placeholder="123"
                            maxLength={4}
                          />
                          {errors.cvv && <span className={styles.errorText}>{errors.cvv}</span>}
                        </div>
                      </div>

                      <div className={styles.checkboxGroup}>
                        <label className={styles.checkboxLabel}>
                          <input
                            type="checkbox"
                            id="saveCard"
                            checked={cardDetails.saveCard}
                            onChange={handleCardChange}
                          />
                          <span className={styles.checkboxCustom}></span>
                          <span className={styles.checkboxText}>
                            Save card for future payments
                          </span>
                        </label>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className={styles.redirectNotice}>
                      <FaPaypal className={styles.redirectIcon} />
                      <p>You will be redirected to PayPal to complete your payment securely.</p>
                    </div>
                  )}

                  {paymentMethod === 'crypto' && (
                    <div className={styles.cryptoAddress}>
                      <p>Send payment to this address:</p>
                      <div className={styles.addressBox}>
                        <code>0x71C7656EC7ab88b098defB751B7401B5f6d8976F</code>
                        <button className={styles.copyButton}>Copy</button>
                      </div>
                      <p className={styles.cryptoNote}>Network: Ethereum (ERC-20)</p>
                    </div>
                  )}
                </div>

                <div className={styles.formActions}>
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className={styles.secondaryButton}
                  >
                    <FaArrowLeft />
                    Back
                  </button>
                  
                  <button
                    type="submit"
                    disabled={processing}
                    className={styles.primaryButton}
                  >
                    {processing ? (
                      <>
                        <span className={styles.spinner}></span>
                        Processing...
                      </>
                    ) : (
                      <>
                        Pay {selectedPlan.currency}{getTotalPrice().total}
                        <FaLock />
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </form>

          <div className={styles.securityBadges}>
            <div className={styles.securityBadge}>
              <FaLock />
              <span>256-bit SSL Secure</span>
            </div>
            <div className={styles.securityBadge}>
              <FaShieldAlt />
              <span>PCI DSS Compliant</span>
            </div>
          </div>
        </div>

        {/* Colonne de droite - Récapitulatif */}
        <div className={styles.orderSummary}>
          <div className={styles.summaryCard}>
            <h3 className={styles.summaryTitle}>Order Summary</h3>
            
            <div className={styles.planDetails}>
              <div className={styles.planHeader}>
                <span className={styles.planName}>{selectedPlan.name}</span>
                <span className={styles.planPrice}>
                  {selectedPlan.currency}{selectedPlan.price}/{selectedPlan.interval}
                </span>
              </div>
              
              <ul className={styles.planFeatures}>
                {selectedPlan.features.map((feature, index) => (
                  <li key={index}>
                    <FaCheckCircle />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.promoCode}>
              <label htmlFor="promoCode">Have a promo code?</label>
              <div className={styles.promoInput}>
                <input
                  type="text"
                  id="promoCode"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter code"
                  disabled={promoApplied}
                />
                <button
                  type="button"
                  onClick={handlePromoCode}
                  disabled={promoApplied || !promoCode}
                >
                  Apply
                </button>
              </div>
              {errors.promo && <span className={styles.errorText}>{errors.promo}</span>}
              {promoApplied && (
                <span className={styles.successText}>
                  20% discount applied successfully!
                </span>
              )}
            </div>

            <div className={styles.priceBreakdown}>
              <div className={styles.priceRow}>
                <span>Subtotal</span>
                <span>{selectedPlan.currency}{getTotalPrice().subtotal}</span>
              </div>
              
              {discount > 0 && (
                <div className={styles.priceRow}>
                  <span>Discount ({discount}%)</span>
                  <span className={styles.discount}>
                    -{selectedPlan.currency}{getTotalPrice().discount}
                  </span>
                </div>
              )}
              
              <div className={styles.priceRow}>
                <span>Tax</span>
                <span>Included</span>
              </div>
              
              <div className={styles.totalRow}>
                <span>Total</span>
                <span className={styles.totalAmount}>
                  {selectedPlan.currency}{getTotalPrice().total}
                </span>
              </div>
            </div>

            <div className={styles.billingInfo}>
              <p className={styles.billingCycle}>
                Billing {selectedPlan.interval}ly
              </p>
              <p className={styles.cancelAnytime}>
                Cancel anytime • No hidden fees
              </p>
            </div>

            <div className={styles.guarantee}>
              <FaShieldAlt />
              <div>
                <strong>30-day money-back guarantee</strong>
                <span>Not satisfied? Get a full refund within 30 days.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}