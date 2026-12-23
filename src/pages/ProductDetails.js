import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="details">
        <h1>Product Not Found</h1>
        <Link to="/products">
          <button className="back-btn">← Back to Products</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="details">
      <Link to="/products">
        <button className="back-btn">← Back to Products</button>
      </Link>

      <img
        src={product.image}
        alt={product.name}
        className="details-image"
      />

      <h1>{product.name}</h1>
      <p className="category">{product.category}</p>
      <p className="details-price">₹{product.price}</p>
      <p className="details-desc">
        {product.description ||
          `This is a high quality ${product.name}. Best price lo dorukuthundhi, ippude order cheyyandi!`}
      </p>

      <div>
        <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>-</button>
        <span> {quantity} </span>
        <button onClick={() => setQuantity(quantity + 1)}>+</button>
      </div>

      <button
        className="details-btn"
        onClick={() => addToCart(product, quantity)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;