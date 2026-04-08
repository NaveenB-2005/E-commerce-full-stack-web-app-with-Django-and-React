import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', password2: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({}); setLoading(true);
    try {
      await register(form.username, form.email, form.password, form.password2);
      navigate('/login');
    } catch (err) {
      setErrors(err.response?.data || { general: 'Registration failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box card">
        <h2>Create account</h2>
        <p>Join thousands of happy shoppers</p>
        {errors.general && <div className="alert alert-error">{errors.general}</div>}
        <form onSubmit={handleSubmit}>
          {[
            { name: 'username', label: 'Username', type: 'text', placeholder: 'johndoe' },
            { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
            { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
            { name: 'password2', label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
          ].map(({ name, label, type, placeholder }) => (
            <div className="form-group" key={name}>
              <label>{label}</label>
              <input name={name} type={type} value={form[name]} onChange={handleChange} placeholder={placeholder} required />
              {errors[name] && <div className="form-error">{Array.isArray(errors[name]) ? errors[name][0] : errors[name]}</div>}
            </div>
          ))}
          <button type="submit" className="btn btn-primary btn-full mt-8" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>
        <p className="auth-link mt-16">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
