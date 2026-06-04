function ProductModal({ product, onClose }) {
  if (!product) return null;

  const whatsappLink =
    `https://wa.me/919652791403?text=Hello%20Pravalika%20Jewels,%20I%20am%20interested%20in%20${encodeURIComponent(product.name)}`;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="close-btn"
          onClick={onClose}
        >
          ✕
        </button>

        <img
          src={product.image}
          alt={product.name}
        />

        <h2>{product.name}</h2>

        <p>{product.category}</p>

        <p>{product.price}</p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
        >
          <button className="buy-btn">
            Buy Now
          </button>
        </a>

      </div>
    </div>
  );
}

export default ProductModal;