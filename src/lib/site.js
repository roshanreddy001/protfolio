export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }

  return 'http://localhost:3000';
}

export const SITE_CONFIG = {
  name: 'Roshan Reddy Basava',
  title: 'Roshan Reddy Basava | Aspiring Backend Engineer & CS Student at VIT-AP',
  shortTitle: 'Roshan Reddy Basava — Portfolio',
  description:
    'Official portfolio of Roshan Reddy Basava, Computer Science student at VIT-AP and Aspiring Backend Engineer specializing in Java, Spring Boot, Backend System Design, Kubernetes, Jenkins CI/CD, and SQL & Database Management.',
  email: 'reddyroshan976@gmail.com',
  linkedin: 'https://www.linkedin.com/in/roshan-reddy-basava-54b449322',
  location: 'Greater Hyderabad Area, India',
  university: 'VIT-AP University',
};
