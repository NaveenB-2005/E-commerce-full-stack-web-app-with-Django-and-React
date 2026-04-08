import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">🛒 ShopApp</Link>
        <div className="navbar-links">
          <NavLink to="/products">Products</NavLink>
          {user && <NavLink to="/orders">Orders</NavLink>}
        </div>
        <div className="navbar-right">
          {user ? (
            <>
              <Link to="/cart" className="cart-badge">
                🛒 Cart
                {cart?.item_count > 0 && (
                  <span className="badge-count">{cart.item_count}</span>
                )}
              </Link>
              <NavLink to="/profile" className="btn btn-ghost btn-sm">{user.username}</NavLink>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn btn-ghost btn-sm">Login</NavLink>
              <NavLink to="/register" className="btn btn-primary btn-sm">Sign Up</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
