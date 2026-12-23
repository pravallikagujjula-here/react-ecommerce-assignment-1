import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav>
      <h2><Link to="/">MyStore</Link></h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </div>
    </nav>
  );
}

export default Navbar;