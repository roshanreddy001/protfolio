import { ImageResponse } from 'next/og';

export const alt = 'Roshan Reddy Basava — Aspiring Backend Engineer & CS Student at VIT-AP';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const pills = [
  'Java & Spring Boot',
  'Backend System Design',
  'Kubernetes',
  'Jenkins CI/CD',
  'SQL & Databases',
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #03050a 0%, #0a1228 55%, #070b18 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
        }}
      >
        {/* Top Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: 800,
                color: '#ffffff',
                marginRight: '16px',
              }}
            >
              RB
            </div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#e2e8f0' }}>
              Roshan Reddy Basava
            </div>
          </div>

          <div
            style={{
              padding: '10px 20px',
              borderRadius: '9999px',
              background: 'rgba(16, 185, 129, 0.14)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              color: '#6ee7b7',
              fontSize: '16px',
              fontWeight: 600,
            }}
          >
            VIT-AP · CS &apos;28 · GPA 8.61
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: '20px',
              fontWeight: 600,
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              color: '#60a5fa',
              marginBottom: '16px',
            }}
          >
            Aspiring Backend Engineer
          </div>
          <div
            style={{
              fontSize: '68px',
              fontWeight: 800,
              lineHeight: 1.06,
              color: '#ffffff',
              letterSpacing: '-1.5px',
              marginBottom: '20px',
            }}
          >
            Roshan Reddy Basava
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#94a3b8',
              lineHeight: 1.45,
              maxWidth: '920px',
            }}
          >
            Building scalable Java &amp; Spring Boot backends, Kubernetes &amp; Jenkins CI/CD pipelines, and SQL-backed web platforms.
          </div>
        </div>

        {/* Bottom Stack Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
          {pills.map((pill) => (
            <div
              key={pill}
              style={{
                padding: '10px 18px',
                borderRadius: '9999px',
                background: 'rgba(59, 130, 246, 0.14)',
                border: '1px solid rgba(96, 165, 250, 0.3)',
                color: '#cbd5e1',
                fontSize: '18px',
                fontWeight: 500,
                marginRight: '12px',
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
