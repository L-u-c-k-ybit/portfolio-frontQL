import React from 'react';

const About: React.FC = () => {
  const container: React.CSSProperties = { maxWidth: 1100, margin: '0 auto', padding: '36px 16px' };
  const grid: React.CSSProperties = { display: 'grid', gap: 18, gridTemplateColumns: '1fr', alignItems: 'start' };
  const card: React.CSSProperties = { padding: 20, borderRadius: 12, background: 'rgba(255,255,255,0.02)', boxShadow: '0 8px 24px rgba(2,6,23,0.6)' };

  return (
    <section style={container}>
      <div style={grid as React.CSSProperties}>
        <div style={card}>
          <h2 style={{ marginTop: 0 }}>About Me</h2>
          <p>I'm <strong>Raktim Baruah</strong>, a Computer Science student at GIMT and a frontend developer focused on building usable, accessible, and performant web applications.</p>

          <h3 style={{ marginBottom: 6 }}>What I do</h3>
          <p style={{ opacity: 0.8 }}>I build web apps using React, TypeScript, and the MERN stack. I enjoy solving UI problems and learning backend patterns.</p>

          <h3 style={{ marginTop: 12 }}>Tech & Tools</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            {['React','TypeScript','Node.js','Express','MongoDB','Git'].map(s => (
              <div key={s} style={{ padding: '8px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.03)', fontWeight: 600 }}>{s}</div>
            ))}
          </div>
        </div>

        <aside style={card}>
          <h3 style={{ marginTop: 0 }}>Education</h3>
          <p style={{ opacity: 0.8 }}><strong>CSE — GIMT</strong></p>

          <h3 style={{ marginTop: 12 }}>Contact</h3>
          <p style={{ opacity: 0.8 }}>raktimbaruah938@gmail.com</p>

          <h3 style={{ marginTop: 12 }}>Social</h3>
          <p style={{ opacity: 0.8 }}>GitHub:L-u-c-k-ybit </p>
        </aside>
      </div>
    </section>
  );
};

export default About;
