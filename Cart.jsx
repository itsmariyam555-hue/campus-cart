import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext.jsx';

export default function Cart() {
  const { cart, changeQty, clearCart, total } = useCart();
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [message, setMessage] = useState('');

  const handleChange = ({ target: { name, value } }) => setForm({ ...form, [name]: value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`Thank you, ${form.name}. Your demo order has been placed.`);
    clearCart();
    setForm({ name: '', email: '', address: '' });
  };

  if (cart.length === 0)
    return <p>{message || 'Your cart is empty.'} <Link to="/">Browse products</Link></p>;

  return (
    <>
      <h1>Your cart</h1>
      {cart.map(({ id, title, price, qty }) => (
        <div className="row" key={id}>
          <span>{title}</span>
          <button aria-label={`Remove one ${title}`} onClick={() => changeQty(id, -1)}>−</button>
          <span>{qty}</span>
          <button aria-label={`Add one ${title}`} onClick={() => changeQty(id, 1)}>+</button>
          <span>${(price * qty).toFixed(2)}</span>
        </div>
      ))}
      <h2>Total: ${total.toFixed(2)}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="address" placeholder="Delivery address" value={form.address} onChange={handleChange} required />
        <button type="submit">Place order</button>
      </form>
    </>
  );
}
