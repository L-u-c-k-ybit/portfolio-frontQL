import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const loc = useLocation();
  const [light, setLight] = useState(false);

  useEffect(() => {
    // apply simple theme on body (inline style)
    document.body.style.background = light ? '#f6f8fb' : '#071022';
    document.body.style.color = light ? '#0b1220' : '#e6eef6';
  }, [light]);

  const navStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 18px',
    borderBottom: light ? '1px solid #e6eef633' : '1px solid rgba(255,255,255,0.06)',
    fontFamily: 'Inter, system-ui, Arial'
  };

  const brandStyle: React.CSSProperties = { display: 'flex', gap: 12, alignItems: 'center', textDecoration: 'none', color: 'inherit' };
  const logoStyle: React.CSSProperties = {
    width: 42, height: 42, borderRadius: 10,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 800, color: '#042', background: light ? 'linear-gradient(135deg,#6ee7b7,#7dd3fc)' : 'linear-gradient(135deg,#6ee7b7,#7dd3fc)'
  };
  const linksStyle: React.CSSProperties = { display: 'flex', gap: 14, alignItems: 'center' };
  const linkStyleBase: React.CSSProperties = { textDecoration: 'none', padding: 8, borderRadius: 8, fontWeight: 600, color: light ? '#253144' : '#9aa4b2' };
  const activeStyle: React.CSSProperties = { color: light ? '#042' : '#e6eef6', background: light ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.03)' };

  return (
    <header style={navStyle}>
      <Link to="/" style={brandStyle} aria-label="Home">
        <div style={logoStyle}>RB</div>
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontWeight: 800 }}>Raktim Baruah</div>
          <div style={{ fontSize: 12, color: light ? '#5b6b7a' : '#9aa4b2' }}>Frontend Developer</div>
        </div>
      </Link>

      <nav style={linksStyle} aria-label="Main navigation">
        <Link to="/" style={loc.pathname === '/' ? { ...linkStyleBase, ...activeStyle } : linkStyleBase}>Home</Link>
        <Link to="/about" style={loc.pathname === '/about' ? { ...linkStyleBase, ...activeStyle } : linkStyleBase}>About</Link>
        <Link to="/projects" style={loc.pathname === '/projects' ? { ...linkStyleBase, ...activeStyle } : linkStyleBase}>Projects</Link>
        <Link to="/contact" style={loc.pathname === '/contact' ? { ...linkStyleBase, ...activeStyle } : linkStyleBase}>Contact</Link>

        <button
          onClick={() => setLight(l => !l)}
          aria-label="Toggle theme"
          style={{ marginLeft: 8, padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: light ? 'rgba(2,6,23,0.04)' : 'rgba(255,255,255,0.04)', color: 'inherit' }}
        >
          {light ? 'Dark' : 'Light'}
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
