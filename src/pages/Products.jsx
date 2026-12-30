import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?limit=0")
      .then((res) => {
        const fashionCategories = [
          "mens-shirts",
          "mens-shoes",
          "mens-watches",
          "womens-dresses",
          "womens-shoes",
          "womens-bags",
          "womens-jewellery",
          "womens-watches",
          "tops",
          "sunglasses"
        ];

        setProducts(
          res.data.products.filter((product) =>
            fashionCategories.includes(product.category)
          )
        );

        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load products");
        setLoading(false);
      });
  }, []);

  const categories = [...new Set(products.map((p) => p.category))];

  let filteredProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || product.category === category)
  );

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="products">
      <h1>Explore Our Collection</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search fashion products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.replaceAll("-", " ")}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      {loading && <p>Loading products...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <p>{filteredProducts.length} products found</p>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <p>No products found.</p>
      )}

      <div className="product-container">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;