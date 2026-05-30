export default function EventsPage() {
  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', textAlign: 'center', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Upcoming Events</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
        Stay tuned for our upcoming IT workshops and training sessions.
      </p>
      <div style={{ marginTop: '3rem', padding: '3rem', background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }} className="animate-slide-up">
         <h2 style={{ color: 'var(--primary-color)', fontStyle: 'italic', marginBottom: '1rem' }}>Coming Soon</h2>
         <p>There are currently no scheduled events. Check back later!</p>
      </div>
    </div>
  );
}
