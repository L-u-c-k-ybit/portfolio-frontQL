import React from 'react';

type Project = { title: string; desc: string; repo: string; demo: string };

const Projects: React.FC = () => {
  const projects: Project[] = [
    { title: 'Hospital Management System', desc: 'MERN app for hospital admin, patient and appointment management.', repo: '#', demo: '#' },
    { title: 'Task Manager', desc: 'React + API based task manager with authentication and CRUD.', repo: '#', demo: '#' },
    { title: 'Portfolio Website', desc: 'This portfolio site built with React and TypeScript.', repo: '#', demo: '#' },
    { title: 'Mini E-commerce', desc: 'Product listing, cart and checkout UI prototype.', repo: '#', demo: '#' },
    { title: 'Data Visualizer', desc: 'Small React dashboard for charts and analytics.', repo: '#', demo: '#' },
    { title: 'CLI Utilities', desc: 'Node scripts and small tooling projects', repo: '#', demo: '#' },
  ];

  const container: React.CSSProperties = { maxWidth: 1100, margin: '0 auto', padding: '36px 16px' };
  const gridStyle: React.CSSProperties = { display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' };
  const cardStyle: React.CSSProperties = { padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.02)', boxShadow: '0 8px 24px rgba(2,6,23,0.6)', minHeight: 120, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' };

  return (
    <section style={container}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>Projects</h1>
        <div style={{ opacity: 0.8 }}>Selected work & prototypes</div>
      </div>

      <div style={{ marginTop: 16, ...gridStyle }}>
        {projects.map((p, i) => (
          <article style={cardStyle} key={i}>
            <div>
              <h3 style={{ margin: 0 }}>{p.title}</h3>
              <p style={{ margin: '8px 0 12px', opacity: 0.85 }}>{p.desc}</p>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <a href={p.repo} target="_blank" rel="noreferrer" style={{ color: 'inherit', opacity: 0.9, textDecoration: 'none' }}>Repo</a>
              <a href={p.demo} target="_blank" rel="noreferrer" style={{ color: 'inherit', opacity: 0.9, textDecoration: 'none' }}>Demo</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
