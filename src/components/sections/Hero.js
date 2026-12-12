'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Linkedin,
  MapPin,
  Sparkles,
  ArrowDown,
  Server,
  Boxes,
  Workflow,
  Database,
  Copy,
  Check,
  Terminal,
} from 'lucide-react';
import styles from './Hero.module.css';

const stackHighlights = [
  'Java & Spring Boot',
  'Backend System Design',
  'Kubernetes',
  'Jenkins · CI/CD',
  'SQL & Databases',
];

const architectureNodes = [
  {
    icon: Server,
    step: '01',
    label: 'Backend Core',
    value: 'Java · Spring Boot · REST APIs',
    status: 'READY',
  },
  {
    icon: Database,
    step: '02',
    label: 'Data Layer',
    value: 'SQL · MySQL · MongoDB',
    status: 'INDEXED',
  },
  {
    icon: Boxes,
    step: '03',
    label: 'Orchestration',
    value: 'Kubernetes · Scalable Pods',
    status: 'SCALING',
  },
  {
    icon: Workflow,
    step: '04',
    label: 'Delivery',
    value: 'Jenkins · Automated CI/CD',
    status: 'ACTIVE',
  },
];

export default function Hero({ profileImageSrc }) {
  const [copied, setCopied] = useState(false);

  const scrollToSection = (e, selector) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('reddyroshan976@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:reddyroshan976@gmail.com';
    }
  };

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.grid}>
          {/* Left Column: Monumental Editorial Intro */}
          <motion.div
            className={styles.intro}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.badgeRow}>
              <div className={styles.statusBadge}>
                <span className={styles.statusDot} />
                <span>Open to Backend &amp; SDE Roles</span>
              </div>
              <span className={styles.universityChip}>VIT-AP · CS &apos;28</span>
            </div>

            <p className={styles.eyebrow}>
              Aspiring Backend Engineer · Java &amp; Distributed Systems
            </p>

            <h1 className={styles.title}>
              Roshan Reddy
              <br />
              <span className={styles.titleAccent}>Basava</span>
            </h1>

            <p className={styles.tagline}>
              Architecting scalable backend services with{' '}
              <span className={styles.inlineHighlight}>Java &amp; Spring Boot</span>,
              automating deployments through{' '}
              <span className={styles.inlineHighlight}>Kubernetes &amp; Jenkins CI/CD</span>,
              and engineering dependable SQL &amp; full-stack platforms.
            </p>

            <div className={styles.actions}>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className={styles.primaryCta}
              >
                <span>Quick Recruiter Inquiry</span>
                <ArrowRight size={17} />
              </a>

              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, '#projects')}
                className={styles.secondaryCta}
              >
                <span>Explore Works</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.copyBtn}
                title="Copy reddyroshan976@gmail.com"
                aria-label="Copy email address"
              >
                {copied ? <Check size={16} className={styles.copiedIcon} /> : <Copy size={16} />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>

              <a
                href="https://www.linkedin.com/in/roshan-reddy-basava-54b449322"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconCta}
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
            </div>

            <div className={styles.techRibbon} aria-label="Core Technologies">
              {stackHighlights.map((item) => (
                <span key={item} className={styles.techPill}>
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Specular Blueprint Card or Profile Portrait */}
          <motion.div
            className={styles.visualCol}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.portraitFrame}>
              <div className={styles.specularLine} aria-hidden="true" />
              <div className={styles.portraitGlow} aria-hidden="true" />

              {profileImageSrc ? (
                <div className={styles.portraitImageWrap}>
                  <Image
                    src={profileImageSrc}
                    alt="Roshan Reddy Basava"
                    width={640}
                    height={440}
                    priority
                    unoptimized
                    sizes="(max-width: 960px) 100vw, 460px"
                    className={styles.portraitImage}
                  />
                  <div className={styles.portraitVignette} aria-hidden="true" />
                </div>
              ) : (
                <div className={styles.archCard}>
                  <div className={styles.archHeader}>
                    <div className={styles.archHeaderLeft}>
                      <Terminal size={14} className={styles.terminalIcon} />
                      <span className={styles.archTitle}>system.architecture</span>
                    </div>
                    <span className={styles.liveTag}>
                      <span className={styles.liveDot} />
                      ONLINE
                    </span>
                  </div>

                  <div className={styles.archList}>
                    {architectureNodes.map((node) => {
                      const Icon = node.icon;
                      return (
                        <div key={node.label} className={styles.archNode}>
                          <span className={styles.archIcon}>
                            <Icon size={16} />
                          </span>
                          <div className={styles.archText}>
                            <div className={styles.archLabelRow}>
                              <span className={styles.archStep}>{node.step}</span>
                              <span className={styles.archLabel}>{node.label}</span>
                            </div>
                            <span className={styles.archValue}>{node.value}</span>
                          </div>
                          <span className={styles.archStatus}>{node.status}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className={styles.portraitFooter}>
                <div className={styles.portraitMeta}>
                  <span className={styles.metaLabel}>
                    <Sparkles size={13} className={styles.metaIcon} />
                    VIT-AP Integrated M.Tech &apos;28
                  </span>
                  <span className={styles.metaSub}>Computer Science · GPA 8.61 / 10</span>
                </div>

                <div className={styles.locationPill}>
                  <MapPin size={13} />
                  <span>Greater Hyderabad</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <a
          href="#about-me"
          onClick={(e) => scrollToSection(e, '#about-me')}
          className={styles.scrollCue}
          aria-label="Scroll to About Me"
        >
          <span>Scroll to explore</span>
          <ArrowDown size={15} className={styles.scrollArrow} />
        </a>
      </div>
    </section>
  );
}
