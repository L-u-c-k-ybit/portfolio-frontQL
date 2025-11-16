import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const container: React.CSSProperties = { maxWidth: 1100, margin: '0 auto', padding: '36px 16px' };
  const heroCard: React.CSSProperties = {
    padding: 28, borderRadius: 12, boxShadow: '0 8px 24px rgba(2,6,23,0.6)', background: 'rgba(255,255,255,0.02)'
  };
  const aside: React.CSSProperties = { minWidth: 260, marginTop: 20 };

  return (
    <section style={container}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}>
        <div style={heroCard}>
          <h1 style={{ margin: 0, fontSize: 28 }}>Hi, I'm <span style={{ color: '#6ee7b7' }}>Raktim Baruah</span> 👋</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: 10 }}>Frontend Developer • CSE Student at GIMT — I build responsive web apps and clean UIs using React & TypeScript.</p>

          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <Link to="/projects" style={{ padding: '10px 14px', borderRadius: 10, background: 'linear-gradient(90deg,#6ee7b7,#7dd3fc)', color: '#042', fontWeight: 700, textDecoration: 'none' }}>View Projects</Link>
            <Link to="/about" style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.06)', color: 'inherit', textDecoration: 'none' }}>About Me</Link>
          </div>

          <div style={{ marginTop: 18 }}>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>Skills</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
              {['React','TypeScript','Node.js','Tailwind/CSS','MongoDB'].map(s => (
                <div key={s} style={{ padding: '8px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.03)', fontWeight: 600 }}>{s}</div>
              ))}
            </div>
          </div>
        </div>

        <aside style={aside}>
          <div style={{ padding: 20, borderRadius: 12, background: 'rgba(255,255,255,0.02)', boxShadow: '0 8px 24px rgba(2,6,23,0.6)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 72, height: 72, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, background: 'linear-gradient(135deg,#6ee7b7,#7dd3fc)', color: '#042' }}>RB</div>
              <div>
                <div style={{ fontWeight: 700 }}>Raktim Baruah</div>
                <div style={{ opacity: 0.8 }}>Frontend Developer</div>
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 13, opacity: 0.8 }}>Contact</div>
              <div style={{ marginTop: 6 }}>raktimbaruah938@gmail.com</div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Home;
