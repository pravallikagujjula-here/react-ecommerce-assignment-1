function ProductDetails({ product, addToCart, setPage }) {
  return (
    <div className="details">
      <button className="back-btn" onClick={() => setPage('home')}>
        ← Back
      </button>

      <img
        src={product.image}
        alt={product.name}
        className="details-image"
      />

      <h1>{product.name}</h1>
      <p className="details-price">₹{product.price}</p>
      <p className="details-desc">
        This is a high quality {product.name}. Best price lo
        dorukuthundhi, ippude order cheyyandi!
      </p>

      <button
        className="details-btn"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;