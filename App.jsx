import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Home from './Home.jsx';
import ProductDetail from './ProductDetail.jsx';
import Cart from './Cart.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<p>Page not found. <Link to="/">Back to shop</Link></p>} />
        </Routes>
      </main>
    </>
  );
}
