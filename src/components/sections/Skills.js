'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Server, Database, Boxes, Layout, Workflow, Network, GitBranch } from 'lucide-react';
import styles from './Skills.module.css';

const categories = [
  {
    id: 'backend',
    title: 'Backend & System Design',
    badge: 'Primary Focus',
    subtitle: 'Service architecture, Java enterprise & RESTful APIs',
    icon: Server,
    skills: [
      { name: 'Java', icon: '/icons/JAVA.png' },
      { name: 'Spring Boot', icon: '/icons/SPRINGBOOT.png' },
      { name: 'Hibernate', icon: '/icons/hibernate.png' },
      { name: 'Node.js', icon: '/icons/Node.svg' },
      { name: 'Express', icon: '/icons/Express.svg', lightPlate: true },
      { name: 'System Design', lucideIcon: Network },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps, CI/CD & Tooling',
    badge: 'Delivery',
    subtitle: 'Container orchestration, automated pipelines & source control',
    icon: Boxes,
    skills: [
      { name: 'Kubernetes', lucideIcon: Boxes },
      { name: 'Jenkins', lucideIcon: Workflow },
      { name: 'CI/CD Pipelines', lucideIcon: GitBranch },
      { name: 'Git & GitHub', icon: '/icons/GIT&GITHUB.png', lightPlate: true },
    ],
  },
  {
    id: 'databases',
    title: 'SQL & Database Management',
    badge: 'Data Layer',
    subtitle: 'Relational schema design, querying & NoSQL persistence',
    icon: Database,
    skills: [
      { name: 'SQL & DB Management', icon: '/icons/SQL.svg', lightPlate: true },
      { name: 'MySQL', icon: '/icons/MySQL.png' },
      { name: 'MongoDB', icon: '/icons/MongoDB.png' },
    ],
  },
  {
    id: 'frontend-ai',
    title: 'Frontend & Applied AI',
    badge: 'Full Stack',
    subtitle: 'Modern web interfaces & ML integration',
    icon: Layout,
    skills: [
      { name: 'React', icon: '/icons/React.svg' },
      { name: 'JavaScript', icon: '/icons/JS.png' },
      { name: 'HTML5', icon: '/icons/HTML.png' },
      { name: 'CSS3', icon: '/icons/CSS.png' },
      { name: 'Bootstrap', icon: '/icons/BOOTSTRAP.png' },
      { name: 'Python', icon: '/icons/Python.svg' },
      { name: 'TensorFlow', icon: '/icons/TensorFlow.svg' },
      { name: 'NumPy', icon: '/icons/NumPy.svg' },
      { name: 'Matplotlib', icon: '/icons/Matplotlib.svg' },
    ],
  },
];

const FILTERS = [
  { id: 'all', label: 'All Stack' },
  { id: 'backend', label: 'Backend' },
  { id: 'devops', label: 'DevOps & CI/CD' },
  { id: 'databases', label: 'SQL & Databases' },
  { id: 'frontend-ai', label: 'Frontend & AI' },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? categories
      : categories.filter((category) => category.id === activeFilter);

  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 // Technical Stack</span>
          <h2 className="gradient-text section-title">Technical Expertise</h2>
          <p className="section-subtitle">
            Backend-first engineering across Java, Spring Boot, SQL, Kubernetes, Jenkins
            CI/CD, and full-stack web technologies.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className={styles.filterBar} role="tablist" aria-label="Filter skills by domain">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`${styles.filterTab} ${isActive ? styles.filterTabActive : ''}`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div
          className={`${styles.grid} ${
            visibleCategories.length === 1 ? styles.gridSingle : ''
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                layout
                className={styles.categoryCard}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <div className={styles.specularLine} aria-hidden="true" />
                <div className={styles.categoryHeader}>
                  <div className={styles.categoryTitleWrap}>
                    <div className={styles.categoryIconBox}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className={styles.categoryTitle}>{category.title}</h3>
                      <p className={styles.categorySubtitle}>{category.subtitle}</p>
                    </div>
                  </div>
                  <span className={styles.categoryBadge}>{category.badge}</span>
                </div>

                <div className={styles.skillsWrap}>
                  {category.skills.map((skill) => {
                    const LucideSkillIcon = skill.lucideIcon;
                    return (
                      <div key={skill.name} className={styles.skillChip}>
                        <span
                          className={`${styles.iconPlate} ${
                            skill.lightPlate ? styles.lightPlate : ''
                          }`}
                        >
                          {skill.icon ? (
                            <Image
                              src={skill.icon}
                              alt={skill.name}
                              width={24}
                              height={24}
                              unoptimized
                              className={styles.skillIcon}
                            />
                          ) : (
                            <LucideSkillIcon size={17} className={styles.lucideSkillIcon} />
                          )}
                        </span>
                        <span className={styles.skillName}>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
