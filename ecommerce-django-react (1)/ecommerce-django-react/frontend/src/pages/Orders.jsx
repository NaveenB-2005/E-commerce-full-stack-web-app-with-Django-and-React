import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getOrders } from '../api';

const STATUS_CLASS = { pending: 'status-pending', processing: 'status-processing', shipped: 'status-shipped', delivered: 'status-delivered', cancelled: 'status-cancelled' };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders().then(r => setOrders(r.data.results || r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading orders…</div>;

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>📦</div>
        <h3>No orders yet</h3>
        <p style={{ marginBottom: '24px' }}>Start shopping to see your orders here.</p>
        <Link to="/products" className="btn btn-primary">Shop Now</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header"><h1>My Orders</h1></div>
      {orders.map(order => (
        <Link to={`/orders/${order.id}`} key={order.id} style={{ display: 'block', marginBottom: '12px' }}>
          <div className="card order-card" style={{ transition: 'box-shadow 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = ''}>
            <div className="order-card-header">
              <span className="order-id">Order #{order.id}</span>
              <span className={`status-badge ${STATUS_CLASS[order.status] || ''}`}>{order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
              <span style={{ fontSize: '13px', color: 'var(--gray-400)' }}>{new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="order-items-list">
              {order.items.slice(0, 3).map(item => (
                <span key={item.id}>{item.product_name} × {item.quantity}{order.items.indexOf(item) < Math.min(2, order.items.length - 1) ? ', ' : ''}</span>
              ))}
              {order.items.length > 3 && <span> +{order.items.length - 3} more</span>}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
              <div className="order-total">${order.total_price}</div>
              <span style={{ fontSize: '13px', color: 'var(--primary)' }}>View Details →</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
