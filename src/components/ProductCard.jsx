import { Link } from "react-router-dom";

function ProductCard({ product }) {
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

      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;