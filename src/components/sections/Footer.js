'use client';

import { Linkedin, Mail, ArrowUp } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topRow}>
          <div className={styles.brandSection}>
            <div className={styles.brandRow}>
              <span className={styles.logoBadge}>RB</span>
              <h3 className={styles.logo}>Roshan Reddy Basava</h3>
            </div>
            <p className={styles.quote}>
              Aspiring Backend Engineer · Java, Spring Boot, Kubernetes &amp; CI/CD.
            </p>
          </div>

          <div className={styles.linkSection}>
            <a
              href="https://www.linkedin.com/in/roshan-reddy-basava-54b449322"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:reddyroshan976@gmail.com"
              className={styles.socialLink}
              aria-label="Email"
            >
              <Mail size={17} />
              <span>Email</span>
            </a>

            <a
              href="#home"
              onClick={scrollToTop}
              className={styles.topBtn}
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
              <span>Top</span>
            </a>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Roshan Reddy Basava. All rights reserved.
          </p>
          <p className={styles.location}>Greater Hyderabad Area · VIT-AP &apos;28</p>
        </div>
      </div>
    </footer>
  );
}
