'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, useSpring } from 'framer-motion';
import clsx from 'clsx';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import styles from './Navigation.module.css';

const navLinks = [
  { name: 'About', href: '#about-me' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Focus', href: '#focus' },
];

export default function Navigation() {
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 40);
  });

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-45% 0px -45% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    const targets = ['#home', ...navLinks.map((l) => l.href), '#contact'];
    targets.forEach((selector) => {
      const el = document.querySelector(selector);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
      setActiveSection(href.replace('#', ''));
    }
  };

  return (
    <>
      <motion.div className={styles.scrollProgress} style={{ scaleX }} aria-hidden="true" />

      <header className={styles.headerWrap}>
        <nav className={clsx(styles.nav, { [styles.scrolled]: isScrolled })} aria-label="Primary">
          <div className={styles.navContainer}>
            <a
              href="#home"
              className={styles.logo}
              onClick={(e) => scrollToSection(e, '#home')}
            >
              <span className={styles.logoBadge}>RB</span>
              <span className={styles.logoText}>Roshan Reddy</span>
            </a>

            <div className={styles.desktopMenu}>
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={clsx(styles.navLink, { [styles.activeLinkText]: isActive })}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className={styles.activePill}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className={styles.navLabel}>{link.name}</span>
                  </a>
                );
              })}
            </div>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className={clsx(styles.contactCta, {
                [styles.contactCtaActive]: activeSection === 'contact',
              })}
            >
              <span>Hire / Connect</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className={styles.mobileToggle}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <motion.div
        className={styles.mobileMenu}
        initial={false}
        animate={mobileMenuOpen ? 'open' : 'closed'}
        variants={{
          open: {
            y: '0%',
            pointerEvents: 'auto',
            transition: { type: 'spring', stiffness: 320, damping: 32, staggerChildren: 0.05, delayChildren: 0.1 },
          },
          closed: {
            y: '-100%',
            pointerEvents: 'none',
            transition: { type: 'spring', stiffness: 320, damping: 34 },
          },
        }}
      >
        <button
          type="button"
          className={styles.closeToggle}
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close navigation menu"
        >
          <X size={26} />
        </button>

        <div className={styles.mobileLinks}>
          {[...navLinks, { name: 'Contact', href: '#contact' }].map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={styles.mobileLink}
              variants={{
                open: { opacity: 1, y: 0 },
                closed: { opacity: 0, y: 24 },
              }}
            >
              <span className={styles.linkIndex}>0{index + 1}</span>
              <span className={styles.linkText}>{link.name}</span>
            </motion.a>
          ))}
        </div>

        <p className={styles.menuFooter}>Roshan Reddy Basava · Portfolio</p>
      </motion.div>
    </>
  );
}
