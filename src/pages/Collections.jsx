import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

function Collections() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const filteredProducts = products.filter(
    (product) => {
      const categoryMatch =
        category === "All" ||
        product.category === category;

      const searchMatch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    }
  );

  return (
    <section className="collections">
      <h1>Our Collections</h1>

      <input
        className="search-box"
        type="text"
        placeholder="Search Jewellery..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="filters">
        <button onClick={() => setCategory("All")}>
          All
        </button>

        <button onClick={() => setCategory("Ring")}>
          Rings
        </button>

        <button onClick={() => setCategory("Necklace")}>
          Necklaces
        </button>

        <button onClick={() => setCategory("Earring")}>
          Earrings
        </button>

        <button onClick={() => setCategory("Bracelet")}>
          Bracelets
        </button>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onView={setSelectedProduct}
          />
        ))}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}

export default Collections;