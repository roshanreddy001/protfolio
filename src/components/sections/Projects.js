'use client';

import { motion } from 'framer-motion';
import { Layers, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import styles from './Projects.module.css';

const projects = [
  {
    index: '01',
    title: 'StreakCounter',
    category: 'Full Stack · LLM',
    date: '2025',
    pipeline: ['React Client', 'Node / Express API', 'MongoDB + LLM Roadmap'],
    description:
      'A high-performance academic streak tracking platform designed to monitor daily consistency from day one. Stores structured progress data in MongoDB and integrates LLMs to generate personalized academic roadmaps and milestone plans.',
    highlights: [
      'Responsive React UI for daily consistency tracking',
      'RESTful Node.js & Express backend backed by MongoDB',
      'LLM-assisted goal tracking and personalized study roadmaps',
    ],
    tech: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'LLM Integration'],
    architectureLabel: 'MERN Stack + LLM Pipeline',
  },
  {
    index: '02',
    title: 'Gesture2Speak',
    category: 'Computer Vision · AI',
    date: '2024',
    pipeline: ['TF Lite Browser Inference', 'Flask API', '30+ Lang Speech Output'],
    description:
      'An AI-powered gesture-to-speech translation system that converts hand gestures into real-time spoken output supporting 30+ languages, combining lightweight browser-side TensorFlow inference with Flask and LLM contextual refinement.',
    highlights: [
      'Real-time browser inference via TensorFlow Lite CDN',
      'Multilingual speech output supporting 30+ languages',
      'Flask processing backend enhanced with LLM context accuracy',
    ],
    tech: ['TensorFlow Lite', 'Python', 'Flask', 'LLM Integration', 'JavaScript', 'Speech Synthesis API'],
    architectureLabel: 'Client-Side ML + Flask API',
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 // Selected Works</span>
          <h2 className="gradient-text section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Production-minded full-stack and applied AI systems built to solve real-world
            productivity and accessibility challenges.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, idx) => (
            <motion.article
              key={project.title}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className={styles.specularLine} aria-hidden="true" />
              <div className={styles.cardWash} aria-hidden="true" />

              <div className={styles.cardTopBar}>
                <div className={styles.metaLeft}>
                  <span className={styles.projectIndex}>{project.index}</span>
                  <span className={styles.categoryPill}>
                    <Sparkles size={12} />
                    {project.category}
                  </span>
                </div>
                <span className={styles.date}>{project.date}</span>
              </div>

              <h3 className={styles.title}>{project.title}</h3>

              {/* Architectural Data Flow Strip */}
              <div className={styles.pipelineStrip} aria-label="System flow">
                {project.pipeline.map((step, sIdx) => (
                  <div key={step} className={styles.pipelineSegment}>
                    <span className={styles.pipelineNode}>{step}</span>
                    {sIdx < project.pipeline.length - 1 && (
                      <ArrowRight size={13} className={styles.pipelineArrow} />
                    )}
                  </div>
                ))}
              </div>

              <p className={styles.description}>{project.description}</p>

              <ul className={styles.highlights}>
                {project.highlights.map((item) => (
                  <li key={item} className={styles.highlightItem}>
                    <CheckCircle2 size={15} className={styles.highlightIcon} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.tags}>
                {project.tech.map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={styles.cardFooter}>
                <span className={styles.archLabel}>
                  <Layers size={14} />
                  {project.architectureLabel}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
