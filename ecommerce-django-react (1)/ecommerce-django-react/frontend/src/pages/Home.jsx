import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 16px' }}>
      <h1 style={{ fontSize: '42px', fontWeight: 800, marginBottom: '16px' }}>
        Welcome to <span style={{ color: 'var(--primary)' }}>ShopApp</span>
      </h1>
      <p style={{ fontSize: '18px', color: 'var(--gray-600)', maxWidth: '500px', margin: '0 auto 32px' }}>
        Discover thousands of products at unbeatable prices. Fast shipping, easy returns.
      </p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/products" className="btn btn-primary" style={{ padding: '12px 28px', fontSize: '16px' }}>
          Shop Now
        </Link>
        <Link to="/register" className="btn btn-outline" style={{ padding: '12px 28px', fontSize: '16px' }}>
          Create Account
        </Link>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px', maxWidth: '700px', margin: '64px auto 0' }}>
        {[['🚚', 'Free Shipping', 'On orders over $50'], ['🔒', 'Secure Payments', 'JWT-protected checkout'], ['↩️', 'Easy Returns', '30-day return policy'], ['⭐', 'Top Quality', 'Curated products only']].map(([icon, title, desc]) => (
          <div key={title} className="card" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>{icon}</div>
            <div style={{ fontWeight: 700, marginBottom: '4px' }}>{title}</div>
            <div style={{ fontSize: '13px', color: 'var(--gray-400)' }}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
