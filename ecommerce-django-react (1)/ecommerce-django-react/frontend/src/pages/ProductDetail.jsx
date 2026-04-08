import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct } from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    getProduct(id).then(r => setProduct(r.data)).catch(() => navigate('/products')).finally(() => setLoading(false));
  }, [id, navigate]);

  const handleAdd = async () => {
    if (!user) { navigate('/login'); return; }
    setAdding(true);
    try {
      await add(product.id, qty);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      alert(err.response?.data?.error || 'Could not add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="loading">Loading…</div>;
  if (!product) return null;

  return (
    <div>
      <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: '24px' }}>← Back</button>
      <div className="product-detail">
        <div className="product-detail-img">
          {product.image
            ? <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius)' }} />
            : '📦'}
        </div>
        <div className="product-detail-info">
          {product.category && <div style={{ color: 'var(--primary)', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: '8px' }}>{product.category.name}</div>}
          <h1>{product.name}</h1>
          <div className="product-detail-price">${product.price}</div>
          <p className="product-detail-desc">{product.description || 'No description available.'}</p>
          <div style={{ fontSize: '13px', color: product.stock > 0 ? 'var(--success)' : 'var(--danger)', marginBottom: '16px', fontWeight: 500 }}>
            {product.stock > 0 ? `✓ In stock (${product.stock} available)` : '✗ Out of stock'}
          </div>
          {product.stock > 0 && (
            <div className="qty-control">
              <span style={{ fontSize: '14px', fontWeight: 500 }}>Quantity:</span>
              <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span className="qty-value">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
            </div>
          )}
          {success && <div className="alert alert-success">✓ Added to cart!</div>}
          <button
            className="btn btn-primary btn-full"
            onClick={handleAdd}
            disabled={product.stock === 0 || adding}
            style={{ padding: '12px' }}
          >
            {adding ? 'Adding…' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
