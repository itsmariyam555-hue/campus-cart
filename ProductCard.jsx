import { Link } from 'react-router-dom';
import { useCart } from './CartContext.jsx';

export default function ProductCard({ product }) {
  const { id, title, price, thumbnail } = product;
  const { addToCart } = useCart();
  return (
    <article className="card">
      <Link to={`/product/${id}`}>
        <img src={thumbnail} alt={title} />
        <h3>{title}</h3>
      </Link>
      <p>${price.toFixed(2)}</p>
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  );
}
