'use client';

import { motion } from 'framer-motion';
import { Server, Boxes, Database } from 'lucide-react';
import styles from './Achievements.module.css';

const focusPillars = [
  {
    icon: Server,
    badge: 'Core Track',
    title: 'Backend System Design & APIs',
    description:
      'Architecting modular services, clean REST APIs, and scalable server logic using Java, Spring Boot, and Hibernate.',
    tags: ['Java', 'Spring Boot', 'System Design', 'REST APIs'],
  },
  {
    icon: Boxes,
    badge: 'DevOps & Delivery',
    title: 'Kubernetes & Jenkins CI/CD',
    description:
      'Container orchestration, automated build-test-deploy pipelines, and reliable delivery workflows for scalable applications.',
    tags: ['Kubernetes', 'Jenkins', 'CI/CD', 'Git & GitHub'],
  },
  {
    icon: Database,
    badge: 'Data Layer',
    title: 'SQL & Database Management',
    description:
      'Designing normalized schemas, optimizing SQL queries, and managing relational and document persistence across MySQL and MongoDB.',
    tags: ['SQL', 'MySQL', 'MongoDB', 'Data Modeling'],
  },
];

export default function Achievements() {
  return (
    <section id="focus" className={styles.section}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">05 // Engineering Focus</span>
          <h2 className="gradient-text section-title">Core Competencies</h2>
          <p className="section-subtitle">
            Key engineering areas I am actively building and deepening for scalable backend roles.
          </p>
        </div>

        <div className={styles.grid}>
          {focusPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.iconBox}>
                    <Icon size={22} />
                  </div>
                  <span className={styles.badge}>{pillar.badge}</span>
                </div>

                <h3 className={styles.title}>{pillar.title}</h3>
                <p className={styles.description}>{pillar.description}</p>

                <div className={styles.tags}>
                  {pillar.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
