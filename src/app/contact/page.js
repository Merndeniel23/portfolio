import styles from "../page.module.css"; // Reuse hero styles

export default function Contact() {
  return (
    <div className="container" style={{ paddingTop: '64px', maxWidth: '600px' }}>
      <h1 className="section-title" style={{ textAlign: 'center' }}>Contact Me</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '48px' }}>
        Have a project in mind? Fill out the form below and I'll get back to you as soon as possible.
      </p>
      
      <form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="name" style={{ fontWeight: '500' }}>Name</label>
          <input type="text" id="name" style={{ padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="email" style={{ fontWeight: '500' }}>Email</label>
          <input type="email" id="email" style={{ padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="message" style={{ fontWeight: '500' }}>Message</label>
          <textarea id="message" rows="5" style={{ padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)', resize: 'vertical' }}></textarea>
        </div>
        <button type="button" className="btn btn-primary" style={{ padding: '16px', fontSize: '1rem' }}>Send Message</button>
      </form>
    </div>
  );
}
