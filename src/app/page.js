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

  return (
    <main className={styles.main}>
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
