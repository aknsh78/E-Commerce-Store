import { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ProductDetails() {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setError("Unable to load product"));
  }, [id]);

  if (error) return <p>{error}</p>;

  if (!product) return <p>Loading product...</p>;

  return (
    <div className="product-details">
      <img src={product.thumbnail} alt={product.title} />

      <div className="product-info">
        <h1>{product.title}</h1>
        <p>Brand: {product.brand || "Not specified"}</p>
        <p>Category: {product.category}</p>
        <h2>${product.price}</h2>
        <p>Rating: {product.rating}/5</p>
        <p>{product.description}</p>

        <p>
          {product.stock > 0 ? "In Stock" : "Out of Stock"}
        </p>

        <button
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
        >
          Add to Cart
        </button>

        <Link to="/products">Back to Products</Link>
      </div>
    </div>
  );
}

export default ProductDetails;