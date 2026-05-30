export default function ResourcesPage() {
  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', textAlign: 'center', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Resources</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
        Help articles, guides, and documentation will be available here soon.
      </p>
      <div style={{ marginTop: '3rem', padding: '3rem', background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }} className="animate-slide-up">
         <h2 style={{ color: 'var(--primary-color)', fontStyle: 'italic', marginBottom: '1rem' }}>Coming Soon</h2>
         <p>We are working on compiling the best resources for your IT needs.</p>
      </div>
    </div>
  );
}
