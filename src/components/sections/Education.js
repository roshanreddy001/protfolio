'use client';

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import styles from './Education.module.css';

const education = [
  {
    degree: 'Integrated M.Tech in Computer Science & Engineering',
    institution: 'VIT-AP University (Vellore Institute of Technology – AP)',
    year: '2023 – 2028',
    highlight: 'GPA: 8.61 · Specialization in AI & ML',
    details:
      'Relevant coursework: Data Structures & Algorithms, Database Management Systems, Web Development, Machine Learning, Deep Learning.',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Sri Chaitanya Junior College',
    year: '2021 – 2023',
    highlight: 'Mathematics, Physics & Chemistry',
    details: null,
  },
  {
    degree: '10th Grade (Secondary Education)',
    institution: 'Bhashyam Public School',
    year: '2021',
    highlight: null,
    details: null,
  },
];

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 // Academic Background</span>
          <h2 className="gradient-text section-title">Education</h2>
          <p className="section-subtitle">
            Building a strong foundation in computer science, system design, databases, and applied machine learning.
          </p>
        </div>

        <div className={styles.timeline}>
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              className={styles.item}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className={styles.node} aria-hidden="true">
                <GraduationCap size={16} />
              </div>

              <div className={styles.card}>
                <div className={styles.header}>
                  <h3 className={styles.degree}>{item.degree}</h3>
                  <span className={styles.year}>{item.year}</span>
                </div>

                <p className={styles.institution}>{item.institution}</p>

                {item.highlight && (
                  <p className={styles.highlightBadge}>{item.highlight}</p>
                )}

                {item.details && (
                  <p className={styles.details}>{item.details}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
