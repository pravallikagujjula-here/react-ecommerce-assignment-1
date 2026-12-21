import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';

function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((item, index) => index !== indexToRemove));
  };

  const clearCart = () => {
    setCart([]);
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setPage('details');
  };

  return (
    <div className="App">
      <Navbar cartCount={cart.length} setPage={setPage} />

      {page === 'home' && (
        <Home addToCart={addToCart} openProduct={openProduct} />
      )}

      {page === 'details' && selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          addToCart={addToCart}
          setPage={setPage}
        />
      )}

      {page === 'cart' && (
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
        />
      )}
    </div>
  );
}

export default App;