function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />

      <h3>{product.title}</h3>
      <p>{product.category}</p>
      <h3>${product.price}</h3>
      <p>Rating: {product.rating}/5</p>

      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;