function ProductCard({ product, addToCart, openProduct }) {
  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        onClick={() => openProduct(product)}
      />
      <h3 onClick={() => openProduct(product)}>
        {product.name}
      </h3>
      <p className="category">{product.category}</p>
      <p>₹{product.price}</p>
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;