import { useParams, Link } from 'react-router-dom';
import useFetch from './useFetch.js';
import { useCart } from './CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(`https://dummyjson.com/products/${id}`);
  const { addToCart } = useCart();

  if (loading) return <p>Loading product…</p>;
  if (error) return <p className="error">Could not load this product: {error}</p>;

  const { title, description, price, rating, stock, thumbnail } = data;
  return (
    <>
      <Link to="/">Back to shop</Link>
      <div className="detail">
        <img src={thumbnail} alt={title} />
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
          <p><strong>${price.toFixed(2)}</strong></p>
          <p>Rating {rating} out of 5</p>
          <p>{stock > 0 ? `${stock} in stock` : 'Out of stock'}</p>
          <button disabled={stock === 0} onClick={() => addToCart(data)}>Add to cart</button>
        </div>
      </div>
    </>
  );
}
