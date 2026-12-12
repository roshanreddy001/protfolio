import fs from 'node:fs';
import path from 'node:path';
import Navigation from '@/components/ui/Navigation';
import Hero from '@/components/sections/Hero';
import AboutMe from '@/components/sections/AboutMe';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Education from '@/components/sections/Education';
import Achievements from '@/components/sections/Achievements';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import { getSiteUrl, SITE_CONFIG } from '@/lib/site';
import styles from './page.module.css';

function getProfileImageSrc() {
  const candidates = ['profile.jpg', 'profile.jpeg', 'profile.png', 'profile.webp'];
  for (const filename of candidates) {
    if (fs.existsSync(path.join(process.cwd(), 'public', filename))) {
      return `/${filename}`;
    }
  }
  return null;
}

export default function Home() {
  const profileImageSrc = getProfileImageSrc();
  const siteUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_CONFIG.shortTitle,
        description: SITE_CONFIG.description,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: SITE_CONFIG.title,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: { '@id': `${siteUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: SITE_CONFIG.name,
        alternateName: ['Roshan Reddy', 'Roshan Basava'],
        url: siteUrl,
        image: profileImageSrc ? `${siteUrl}${profileImageSrc}` : `${siteUrl}/opengraph-image`,
        email: `mailto:${SITE_CONFIG.email}`,
        jobTitle: 'Aspiring Backend Engineer',
        description: SITE_CONFIG.description,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          addressCountry: 'IN',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'VIT-AP University',
        },
        sameAs: [SITE_CONFIG.linkedin],
        knowsAbout: [
          'Java',
          'Spring Boot',
          'Hibernate',
          'Backend System Design',
          'Kubernetes',
          'Jenkins',
          'CI/CD',
          'SQL',
          'Database Management',
          'MySQL',
          'MongoDB',
          'Node.js',
          'React',
          'Python',
          'TensorFlow',
        ],
      },
    ],
  };

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Navigation />
      <Hero profileImageSrc={profileImageSrc} />
      <div className={styles.contentZone} id="content-start">
        <AboutMe />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
