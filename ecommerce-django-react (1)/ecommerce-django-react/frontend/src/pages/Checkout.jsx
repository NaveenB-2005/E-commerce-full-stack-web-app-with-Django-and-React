import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkout } from '../api';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, fetchCart } = useCart();
  const [form, setForm] = useState({ shipping_address: '', payment_method: 'simulated' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const items = cart?.items || [];

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.shipping_address.trim()) { setError('Please enter a shipping address.'); return; }
    setLoading(true); setError('');
    try {
      const { data } = await checkout(form);
      await fetchCart();
      navigate(`/orders/${data.id}`, { state: { success: true } });
    } catch (err) {
      setError(err.response?.data?.error || 'Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart'); return null;
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Checkout</h1>
      {error && <div className="alert alert-error">{error}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px' }}>
        <form onSubmit={handleSubmit}>
          <div className="card" style={{ padding: '24px', marginBottom: '16px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: 600 }}>Shipping Address</h3>
            <div className="form-group">
              <label>Full Address</label>
              <textarea
                name="shipping_address"
                value={form.shipping_address}
                onChange={handleChange}
                placeholder="123 Main St, City, State, ZIP, Country"
                rows={3}
                required
              />
            </div>
          </div>
          <div className="card" style={{ padding: '24px', marginBottom: '16px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: 600 }}>Payment Method</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[['simulated', '💳 Credit/Debit Card (Simulated)', 'Instant payment confirmation'], ['cod', '💵 Cash on Delivery', 'Pay when you receive your order']].map(([val, label, desc]) => (
                <label key={val} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '14px', border: `2px solid ${form.payment_method === val ? 'var(--primary)' : 'var(--gray-200)'}`, borderRadius: 'var(--radius)', cursor: 'pointer', transition: 'border-color 0.15s' }}>
                  <input type="radio" name="payment_method" value={val} checked={form.payment_method === val} onChange={handleChange} style={{ marginTop: '3px' }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>{label}</div>
                    <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '2px' }}>{desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-full" style={{ padding: '13px' }} disabled={loading}>
            {loading ? 'Placing Order…' : `Place Order — $${cart?.total}`}
          </button>
        </form>
        <div className="card" style={{ padding: '20px', alignSelf: 'start' }}>
          <h3 style={{ marginBottom: '14px', fontSize: '15px', fontWeight: 600 }}>Order Items ({cart?.item_count})</h3>
          {items.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '7px 0', borderBottom: '1px solid var(--gray-100)' }}>
              <span style={{ color: 'var(--gray-600)' }}>{item.product.name} × {item.quantity}</span>
              <span style={{ fontWeight: 600 }}>${item.subtotal}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontWeight: 700, fontSize: '16px' }}>
            <span>Total</span><span style={{ color: 'var(--primary)' }}>${cart?.total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
