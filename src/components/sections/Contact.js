'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  GraduationCap,
  Code2,
  Rocket,
  Users,
  MessageSquare,
  Check,
  Clock,
} from 'lucide-react';
import styles from './Contact.module.css';

const INQUIRY_OPTIONS = [
  { label: 'Job Opportunity', icon: Briefcase },
  { label: 'Internship Opportunity', icon: GraduationCap },
  { label: 'Technical Interview', icon: Code2 },
  { label: 'Freelance Project', icon: Rocket },
  { label: 'Collaboration', icon: Users },
  { label: 'Other', icon: MessageSquare },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const companyInputRef = useRef(null);
  const lastSubmittedFingerprint = useRef('');

  const [inquiryType, setInquiryType] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleSelectInquiry = (label) => {
    setInquiryType(label);
    setStatus(null);
    setFeedbackMessage('');
    setTimeout(() => {
      companyInputRef.current?.focus();
    }, 80);
  };

  const resetFeedbackOnEdit = () => {
    if (status === 'error') {
      setStatus(null);
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const trimmedCompany = companyName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!inquiryType) {
      setStatus('error');
      setFeedbackMessage('Please select an inquiry type to continue.');
      return;
    }

    if (!trimmedCompany) {
      setStatus('error');
      setFeedbackMessage('Please enter your company or organization name.');
      companyInputRef.current?.focus();
      return;
    }

    if (!trimmedEmail && !trimmedPhone) {
      setStatus('error');
      setFeedbackMessage('Please provide either an email address or a phone number.');
      return;
    }

    if (trimmedEmail && !EMAIL_REGEX.test(trimmedEmail)) {
      setStatus('error');
      setFeedbackMessage('Please enter a valid email address.');
      return;
    }

    if (trimmedPhone && trimmedPhone.replace(/\D/g, '').length < 7) {
      setStatus('error');
      setFeedbackMessage('Please enter a valid phone number.');
      return;
    }

    const fingerprint = `${inquiryType}|${trimmedCompany.toLowerCase()}|${trimmedEmail.toLowerCase()}|${trimmedPhone}`;
    if (lastSubmittedFingerprint.current === fingerprint) {
      setStatus('error');
      setFeedbackMessage('This inquiry was already submitted. Update details to send another.');
      return;
    }

    setLoading(true);
    setStatus(null);
    setFeedbackMessage('');

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setLoading(false);
      setStatus('error');
      setFeedbackMessage(
        'Email service is not configured. Please reach out directly at reddyroshan976@gmail.com.'
      );
      return;
    }

    const timestamp = new Date().toLocaleString();
    const buildParams = (replyEmail) => ({
      from_name: `${trimmedCompany} (${inquiryType})`,
      from_email: replyEmail,
      contact_email: trimmedEmail || 'Not provided',
      subject: `[Portfolio Inquiry] ${inquiryType} - ${trimmedCompany}`,
      message: [
        `Inquiry Type: ${inquiryType}`,
        `Company Name: ${trimmedCompany}`,
        `Email Address: ${trimmedEmail || 'Not provided (Phone contact)'}`,
        `Phone Number: ${trimmedPhone || 'Not provided'}`,
      ].join('\n'),
      message_time: timestamp,
      inquiry_type: inquiryType,
      company_name: trimmedCompany,
      phone_number: trimmedPhone || 'Not provided',
    });

    const markSuccess = () => {
      lastSubmittedFingerprint.current = fingerprint;
      setLoading(false);
      setStatus('success');
      setFeedbackMessage(
        `Inquiry sent for ${trimmedCompany}! Thank you — I will follow up shortly.`
      );
      setCompanyName('');
      setEmail('');
      setPhone('');
    };

    try {
      await emailjs.send(
        serviceId,
        templateId,
        buildParams(trimmedEmail || ''),
        { publicKey }
      );
      markSuccess();
    } catch (firstError) {
      // Some EmailJS templates reject an empty Reply-To; retry with owner email as Reply-To fallback
      if (!trimmedEmail && (firstError?.status === 400 || firstError?.status === 422)) {
        try {
          await emailjs.send(
            serviceId,
            templateId,
            buildParams('reddyroshan976@gmail.com'),
            { publicKey }
          );
          markSuccess();
          return;
        } catch (retryError) {
          console.error('EmailJS retry error:', retryError?.status, retryError?.text || retryError);
        }
      }

      setLoading(false);
      setStatus('error');
      setFeedbackMessage(
        'Could not send automatically right now. Click below to send via your email app or reach me at reddyroshan976@gmail.com.'
      );
      console.error('EmailJS inquiry error:', firstError?.status, firstError?.text || firstError);
    }
  };

  const mailtoFallbackHref = `mailto:reddyroshan976@gmail.com?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${inquiryType || 'Inquiry'} - ${companyName.trim() || 'Recruiter'}`
  )}&body=${encodeURIComponent(
    [
      `Inquiry Type: ${inquiryType || 'Not specified'}`,
      `Company Name: ${companyName.trim() || 'Not specified'}`,
      `Email: ${email.trim() || 'Not provided'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
    ].join('\n')
  )}`;

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          {/* Left Column: Direct Details (Preserved) */}
          <div className={styles.info}>
            <span className="section-eyebrow">06 // Get In Touch</span>
            <h2 className={`gradient-text ${styles.heading}`}>Let&apos;s Connect</h2>
            <p className={styles.subtext}>
              Based in the Greater Hyderabad Area, India. Always open to discussing
              backend engineering internships, full-time roles, and building scalable software.
            </p>

            <div className={styles.contactCards}>
              <a href="mailto:reddyroshan976@gmail.com" className={styles.contactItem}>
                <span className={styles.contactIcon}>
                  <Mail size={18} />
                </span>
                <div>
                  <span className={styles.contactLabel}>Email</span>
                  <span className={styles.contactValue}>reddyroshan976@gmail.com</span>
                </div>
              </a>

              <a href="tel:+919949458597" className={styles.contactItem}>
                <span className={styles.contactIcon}>
                  <Phone size={18} />
                </span>
                <div>
                  <span className={styles.contactLabel}>Phone</span>
                  <span className={styles.contactValue}>+91 9949458597</span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/roshan-reddy-basava-54b449322"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactItem}
              >
                <span className={styles.contactIcon}>
                  <Linkedin size={18} />
                </span>
                <div>
                  <span className={styles.contactLabel}>LinkedIn</span>
                  <span className={styles.contactValue}>roshan-reddy-basava</span>
                </div>
              </a>

              <div className={styles.contactItemStatic}>
                <span className={styles.contactIcon}>
                  <MapPin size={18} />
                </span>
                <div>
                  <span className={styles.contactLabel}>Location</span>
                  <span className={styles.contactValue}>Greater Hyderabad Area, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Fast Recruiter Inquiry Form */}
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.formHeader}>
              <div>
                <h3 className={styles.formTitle}>Quick Recruiter Inquiry</h3>
                <p className={styles.formSubtitle}>
                  Select an option and drop your contact details — no long forms.
                </p>
              </div>
              <span className={styles.timeBadge}>
                <Clock size={12} />
                <span>~15 sec</span>
              </span>
            </div>

            {/* Step 1: Selectable Inquiry Options */}
            <div className={styles.inquiryBlock}>
              <span className={styles.label}>
                1. Inquiry Type <span className={styles.requiredMark}>*</span>
              </span>

              <div
                className={styles.inquiryGrid}
                role="radiogroup"
                aria-label="Select inquiry type"
              >
                {INQUIRY_OPTIONS.map(({ label, icon: Icon }) => {
                  const isSelected = inquiryType === label;
                  const mailtoFallbackHref = `mailto:reddyroshan976@gmail.com?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${inquiryType || 'Inquiry'} - ${companyName.trim() || 'Recruiter'}`
  )}&body=${encodeURIComponent(
    [
      `Inquiry Type: ${inquiryType || 'Not specified'}`,
      `Company Name: ${companyName.trim() || 'Not specified'}`,
      `Email: ${email.trim() || 'Not provided'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
    ].join('\n')
  )}`;

  return (
                    <button
                      key={label}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectInquiry(label)}
                      className={`${styles.inquiryCard} ${isSelected ? styles.inquiryCardSelected : ''
                        }`}
                    >
                      <span className={styles.inquiryCardIcon}>
                        <Icon size={16} />
                      </span>
                      <span className={styles.inquiryCardText}>{label}</span>
                      {isSelected && (
                        <span className={styles.selectedCheck} aria-hidden="true">
                          <Check size={12} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Minimum Required Fields (Shown after selecting inquiry type) */}
            <AnimatePresence initial={false}>
              {inquiryType ? (
                <motion.div
                  key="inquiry-fields"
                  className={styles.fieldsReveal}
                  initial={{ opacity: 0, height: 0, y: 8 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: 8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className={styles.field}>
                    <label htmlFor="company" className={styles.label}>
                      2. Company Name <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      ref={companyInputRef}
                      id="company"
                      name="company_name"
                      type="text"
                      placeholder="e.g. Google, Razorpay, Startup Inc."
                      className={styles.input}
                      value={companyName}
                      onChange={(e) => {
                        setCompanyName(e.target.value);
                        resetFeedbackOnEdit();
                      }}
                      required
                    />
                  </div>

                  <div className={styles.contactMethodHeader}>
                    <span className={styles.label}>3. How should I reach you?</span>
                    <span className={styles.eitherHint}>Email or Phone (at least one)</span>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label htmlFor="email" className={styles.subLabel}>
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="from_email"
                        type="email"
                        placeholder="recruiter@company.com"
                        className={styles.input}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          resetFeedbackOnEdit();
                        }}
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="phone" className={styles.subLabel}>
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone_number"
                        type="tel"
                        placeholder="+91 98765 43210"
                        className={styles.input}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          resetFeedbackOnEdit();
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={loading}
                  >
                    <Send size={16} />
                    <span>{loading ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
                  </button>
                </motion.div>
              ) : (
                <div className={styles.promptBanner}>
                  Select an inquiry option above to enter your company &amp; contact info.
                </div>
              )}
            </AnimatePresence>

            {status === 'success' && (
              <div className={styles.successMessage} role="status">
                <CheckCircle2 size={17} className={styles.statusIcon} />
                <span>{feedbackMessage}</span>
              </div>
            )}

            {status === 'error' && (
              <div className={styles.errorMessage} role="alert">
                <AlertCircle size={17} className={styles.statusIcon} />
                <div className={styles.errorContent}>
                  <span>{feedbackMessage}</span>
                  <a href={mailtoFallbackHref} className={styles.fallbackMailBtn}>
                    <Mail size={14} />
                    <span>Open in Email App</span>
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
