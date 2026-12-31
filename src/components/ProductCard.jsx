import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />

      <h3>{product.title}</h3>
      <p>{product.category.replaceAll("-", " ")}</p>
      <h3>${product.price}</h3>
      <p>Rating: {product.rating}/5</p>

      <Link to={`/products/${product.id}`}>
        View Details
      </Link>

      <button
        onClick={() => addToCart(product)}
        disabled={product.stock === 0}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;