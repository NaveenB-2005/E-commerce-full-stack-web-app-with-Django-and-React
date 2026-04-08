import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, loading, update, remove } = useCart();
  const navigate = useNavigate();

  if (loading) return <div className="loading">Loading cart…</div>;

  const items = cart?.items || [];

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>🛒</div>
        <h3>Your cart is empty</h3>
        <p style={{ marginBottom: '24px' }}>Add some products to get started.</p>
        <Link to="/products" className="btn btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Your Cart</h1>
        <span style={{ color: 'var(--gray-400)', fontSize: '14px' }}>{cart.item_count} item{cart.item_count !== 1 ? 's' : ''}</span>
      </div>
      <div className="cart-layout">
        <div className="card">
          {items.map(item => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-img">
                {item.product.image
                  ? <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '6px' }} />
                  : '📦'}
              </div>
              <div className="cart-item-info">
                <div className="cart-item-name">{item.product.name}</div>
                <div className="cart-item-price">${item.product.price} each</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button className="qty-btn" onClick={() => update(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                <span className="qty-value">{item.quantity}</span>
                <button className="qty-btn" onClick={() => update(item.id, item.quantity + 1)} disabled={item.quantity >= item.product.stock}>+</button>
              </div>
              <div className="cart-item-subtotal">${item.subtotal}</div>
              <button className="btn btn-ghost btn-sm" onClick={() => remove(item.id)} title="Remove">✕</button>
            </div>
          ))}
        </div>
        <div className="card cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>${cart.total}</span></div>
          <div className="summary-row"><span>Shipping</span><span style={{ color: 'var(--success)' }}>Free</span></div>
          <hr className="divider" />
          <div className="summary-row summary-total"><span>Total</span><span>${cart.total}</span></div>
          <button className="btn btn-primary btn-full mt-16" onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>
          <Link to="/products" className="btn btn-ghost btn-full mt-8" style={{ textAlign: 'center', display: 'block', padding: '8px' }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
