import React from 'react';

const Footer: React.FC = () => {
  const wrap: React.CSSProperties = { padding: '28px 18px', textAlign: 'center', fontSize: 14, color: 'inherit' };
  const small: React.CSSProperties = { opacity: 0.8, fontSize: 13 };
  return (
    <footer style={wrap}>
      <div>Made with ❤️ by <strong>Raktim Baruah</strong></div>
      <div style={small}>Email: raktimbaruah938@gmail.com • GitHub: L-u-c-k-ybit</div>
    </footer>
  );
};

export default Footer;
