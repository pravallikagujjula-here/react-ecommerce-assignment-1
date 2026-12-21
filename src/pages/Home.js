import { useState } from 'react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

function Home({ addToCart, openProduct }) {
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="title">Our Products</h1>

      <input
        className="search-box"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProducts.length === 0 ? (
        <h2 className="title">No products found 😢</h2>
      ) : (
        <div className="products">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              openProduct={openProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;