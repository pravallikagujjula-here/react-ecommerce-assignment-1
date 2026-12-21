function Navbar({ cartCount, setPage }) {
  return (
    <nav>
      <h2 onClick={() => setPage('home')}>MyStore</h2>
      <div>
        <span onClick={() => setPage('home')}>Home</span>
        <span onClick={() => setPage('home')}>Products</span>
        <span onClick={() => setPage('cart')}>Cart ({cartCount})</span>
      </div>
    </nav>
  );
}

export default Navbar;