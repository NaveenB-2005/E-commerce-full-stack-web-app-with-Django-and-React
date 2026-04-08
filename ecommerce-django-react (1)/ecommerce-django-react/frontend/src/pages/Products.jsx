import { useState, useEffect } from 'react';
import { getProducts, getCategories } from '../api';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [ordering, setOrdering] = useState('-created_at');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => { getCategories().then(r => setCategories(r.data.results || r.data)); }, []);

  useEffect(() => {
    setLoading(true);
    const params = { page, ordering };
    if (search) params.search = search;
    if (category) params.category = category;
    getProducts(params)
      .then(r => {
        setProducts(r.data.results || r.data);
        if (r.data.count) setTotalPages(Math.ceil(r.data.count / 12));
      })
      .finally(() => setLoading(false));
  }, [search, category, ordering, page]);

  const handleSearch = (e) => { setSearch(e.target.value); setPage(1); };
  const handleCategory = (e) => { setCategory(e.target.value); setPage(1); };

  return (
    <div>
      <div className="page-header">
        <h1>Products</h1>
        <span style={{ color: 'var(--gray-400)', fontSize: '14px' }}>{products.length} items</span>
      </div>
      <div className="filters">
        <input placeholder="Search products…" value={search} onChange={handleSearch} />
        <select value={category} onChange={handleCategory}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
        </select>
        <select value={ordering} onChange={e => { setOrdering(e.target.value); setPage(1); }}>
          <option value="-created_at">Newest</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>
      {loading ? (
        <div className="loading">Loading products…</div>
      ) : products.length === 0 ? (
        <div className="empty-state"><h3>No products found</h3><p>Try adjusting your search or filters.</p></div>
      ) : (
        <>
          <div className="product-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '32px' }}>
              <button className="btn btn-ghost btn-sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
              <span style={{ padding: '5px 12px', fontSize: '14px', color: 'var(--gray-600)' }}>Page {page} of {totalPages}</span>
              <button className="btn btn-ghost btn-sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
