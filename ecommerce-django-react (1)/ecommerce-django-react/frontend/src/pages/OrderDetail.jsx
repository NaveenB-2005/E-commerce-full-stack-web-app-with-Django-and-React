import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { getOrder } from '../api';

const STATUS_CLASS = { pending: 'status-pending', processing: 'status-processing', shipped: 'status-shipped', delivered: 'status-delivered', cancelled: 'status-cancelled' };
const STEPS = ['pending', 'processing', 'shipped', 'delivered'];

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrder(id).then(r => setOrder(r.data)).catch(() => navigate('/orders')).finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="loading">Loading…</div>;
  if (!order) return null;

  const stepIndex = STEPS.indexOf(order.status);

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      {location.state?.success && (
        <div className="alert alert-success" style={{ marginBottom: '24px' }}>
          ✓ Order placed successfully! Your order #{order.id} is confirmed.
        </div>
      )}
      <button className="btn btn-ghost btn-sm" onClick={() => navigate('/orders')} style={{ marginBottom: '20px' }}>← Back to Orders</button>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '8px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700 }}>Order #{order.id}</h1>
        <span className={`status-badge ${STATUS_CLASS[order.status] || ''}`} style={{ fontSize: '13px', padding: '4px 14px' }}>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
      </div>

      {/* Progress tracker */}
      {order.status !== 'cancelled' && (
        <div className="card" style={{ padding: '20px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '14px', left: '10%', right: '10%', height: '2px', background: 'var(--gray-200)', zIndex: 0 }} />
            <div style={{ position: 'absolute', top: '14px', left: '10%', width: `${(stepIndex / (STEPS.length - 1)) * 80}%`, height: '2px', background: 'var(--primary)', zIndex: 1, transition: 'width 0.3s' }} />
            {STEPS.map((step, i) => (
              <div key={step} style={{ textAlign: 'center', zIndex: 2, flex: 1 }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: i <= stepIndex ? 'var(--primary)' : 'var(--gray-200)', color: i <= stepIndex ? '#fff' : 'var(--gray-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px', fontSize: '13px', fontWeight: 700 }}>
                  {i < stepIndex ? '✓' : i + 1}
                </div>
                <div style={{ fontSize: '11px', color: i <= stepIndex ? 'var(--primary)' : 'var(--gray-400)', fontWeight: i === stepIndex ? 600 : 400, textTransform: 'capitalize' }}>{step}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card" style={{ padding: '20px', marginBottom: '16px' }}>
        <h3 style={{ marginBottom: '14px', fontSize: '15px', fontWeight: 600 }}>Items</h3>
        {order.items.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '14px' }}>
            <div>
              <div style={{ fontWeight: 500 }}>{item.product_name}</div>
              <div style={{ color: 'var(--gray-400)', fontSize: '12px' }}>${item.price} × {item.quantity}</div>
            </div>
            <div style={{ fontWeight: 700 }}>${item.subtotal}</div>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontWeight: 700, fontSize: '17px' }}>
          <span>Total</span><span style={{ color: 'var(--primary)' }}>${order.total_price}</span>
        </div>
      </div>

      <div className="card" style={{ padding: '20px' }}>
        <h3 style={{ marginBottom: '14px', fontSize: '15px', fontWeight: 600 }}>Order Info</h3>
        {[
          ['Date', new Date(order.created_at).toLocaleString()],
          ['Payment', order.payment_method === 'simulated' ? 'Card (Simulated)' : 'Cash on Delivery'],
          ['Payment Status', order.payment_status ? '✓ Paid' : '⏳ Pending'],
          ['Shipping Address', order.shipping_address],
        ].map(([label, value]) => (
          <div key={label} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '8px', padding: '8px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '14px' }}>
            <span style={{ color: 'var(--gray-400)', fontWeight: 500 }}>{label}</span>
            <span style={{ color: 'var(--gray-800)' }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
