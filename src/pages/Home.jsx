import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to ShopNest</h1>
        <p>Discover amazing products at unbeatable prices.</p>

        <Link to="/products" className="shop-btn">
          Shop Now
        </Link>
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>

        <div className="category-container">
          <div className="category">Electronics</div>
          <div className="category">Men's Clothing</div>
          <div className="category">Women's Clothing</div>
          <div className="category">Jewellery</div>
        </div>
      </section>
    </div>
  );
}

export default Home;