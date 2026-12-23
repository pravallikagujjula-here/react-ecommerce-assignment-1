import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </Link>
      <h3>{product.name}</h3>
      <p className="category">{product.category}</p>
      <p>₹{product.price}</p>
      <Link to={`/products/${product.id}`}>
        <button>View Details</button>
      </Link>
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;