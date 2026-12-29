import { Link, NavLink } from 'react-router-dom';
import { useCart } from './CartContext.jsx';

export default function Navbar() {
  const { count } = useCart();
  return (
    <header>
      <Link to="/" className="brand">Campus Cart</Link>
      <nav>
        <NavLink to="/">Shop</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
      </nav>
    </header>
  );
}
