import { useState } from 'react';
import useFetch from './useFetch.js';
import ProductCard from './ProductCard.jsx';

export default function Home() {
  const { data, loading, error } = useFetch('https://dummyjson.com/products?limit=60');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  if (loading) return <p>Loading products…</p>;
  if (error) return <p className="error">Could not load products: {error}. Refresh to try again.</p>;

  const { products } = data;
  const categories = ['all', ...new Set(products.map((p) => p.category))];
  const shown = products.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      p.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <h1>Shop</h1>
      <div className="filters">
        <input aria-label="Search products" placeholder="Search products" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      {shown.length === 0 ? (
        <p>No products match. Try another search or category.</p>
      ) : (
        <div className="grid">
          {shown.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </>
  );
}
