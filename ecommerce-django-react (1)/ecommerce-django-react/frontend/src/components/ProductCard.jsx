import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { add } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!user) { navigate('/login'); return; }
    try { await add(product.id, 1); }
    catch (err) { alert(err.response?.data?.error || 'Could not add to cart'); }
  };

  return (
    <div className="product-card" onClick={() => navigate(`/products/${product.id}`)}>
      <div className="product-card-img">
        {product.image
          ? <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : '📦'}
      </div>
      <div className="product-card-body">
        {product.category && <div className="product-card-category">{product.category.name}</div>}
        <div className="product-card-name">{product.name}</div>
        <div>
          <span className="product-card-price">${product.price}</span>
          <span className="product-card-stock">{product.stock > 0 ? `${product.stock} left` : 'Out of stock'}</span>
        </div>
      </div>
      <div className="product-card-footer">
        <button
          className="btn btn-primary btn-sm btn-full"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? 'Out of Stock' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  );
}
