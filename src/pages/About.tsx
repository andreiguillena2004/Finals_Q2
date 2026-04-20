const About = () => {
  return (
    <div className="container glass" style={{ marginTop: '2rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>About This App</h1>
      <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
        This is the frontend implementation for Finals_Q2. It uses React, TypeScript, and Vite, and connects to a custom .NET Web API backend.
      </p>
      <br />
      <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
        It features a full CRUD implementation, proper state management via Context, strict mapping/filtering rules, stable keys, and a reusable dark/light theming system.
      </p>
    </div>
  );
};

export default About;
