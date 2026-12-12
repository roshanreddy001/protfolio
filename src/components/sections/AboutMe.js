'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import styles from './AboutMe.module.css';

const metrics = [
  { tag: 'SYSTEMS', value: '10+', label: 'Projects Engineered & Built' },
  { tag: 'ACADEMIC', value: '8.61', label: 'Current GPA at VIT-AP (CS & AI/ML)' },
  { tag: 'AI / NLP', value: '30+', label: 'Languages in AI Voice System' },
  { tag: 'DEVOPS', value: 'CI/CD', label: 'Kubernetes & Jenkins Pipelines' },
];

export default function AboutMe() {
  return (
    <section id="about-me" className={styles.section}>
      <div className="container">
        <motion.div
          className={styles.bentoShell}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.specularLine} aria-hidden="true" />
          <div className={styles.grid}>
            {/* Left: Narrative */}
            <div className={styles.narrative}>
              <div className={styles.sectionTag}>
                <Sparkles size={13} />
                <span>01 // About Me</span>
              </div>

              <h2 className={`gradient-text ${styles.heading}`}>
                Building scalable backend systems with clean engineering fundamentals.
              </h2>

              <div className={styles.body}>
                <p>
                  I am a <span className={styles.highlight}>Computer Science student at VIT-AP</span>{' '}
                  and an <span className={styles.highlight}>Aspiring Backend Engineer</span>{' '}
                  focused on designing reliable, maintainable software. Currently pursuing an{' '}
                  <span className={styles.highlight}>Integrated M.Tech in Computer Science (AI &amp; ML)</span>,
                  I bridge solid backend architecture with fast, modern full-stack execution.
                </p>
                <p>
                  My core engineering focus centers on{' '}
                  <span className={styles.highlight}>Java &amp; Spring Boot</span>,{' '}
                  <span className={styles.highlight}>Backend System Design</span>,{' '}
                  <span className={styles.highlight}>SQL &amp; Database Management</span>, and
                  automating delivery using{' '}
                  <span className={styles.highlight}>Kubernetes &amp; Jenkins CI/CD</span>{' '}
                  — alongside shipping full-stack MERN and applied AI applications.
                </p>
              </div>
            </div>

            {/* Right: 2x2 Telemetry Bento Tiles */}
            <div className={styles.metricsGrid}>
              {metrics.map((metric) => (
                <div key={metric.label} className={styles.metricBox}>
                  <span className={styles.metricTag}>{metric.tag}</span>
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
