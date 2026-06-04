function ProductCard({ product, onView }) {
  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.name}
      />

      <h3>{product.name}</h3>

      <p>{product.category}</p>

      <p>{product.price}</p>

      <button onClick={() => onView(product)}>
        View Details
      </button>
    </div>
  );
}

export default ProductCard;