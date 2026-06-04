import { useRef, useState } from "react";

import videoFile from "../assets/videos/jewellery.mp4";

import products from "../data/products";

import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

function Home() {
  const featuredRef = useRef(null);

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const scrollToCollections = () => {
    featuredRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Hero Video Section */}

      <section className="hero-video">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="background-video"
        >
          <source
            src={videoFile}
            type="video/mp4"
          />
        </video>

        <div className="hero-overlay">
          <h1>Pravalika Jewels</h1>

          <p>
            Timeless Elegance Crafted For Every
            Occasion
          </p>

          <button
            onClick={scrollToCollections}
          >
            Explore Collection
          </button>
        </div>
      </section>

      {/* Featured Collections */}

      <section
        className="featured"
        ref={featuredRef}
      >
        <h2>Featured Collections</h2>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onView={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Newsletter */}

      <section className="newsletter">
        <h2>Stay Updated</h2>

        <p>
          Subscribe for new arrivals and
          exclusive offers.
        </p>

        <input
          type="email"
          placeholder="Enter your email"
        />

        <button>
          Subscribe
        </button>
      </section>

      {/* Product Modal */}

      <ProductModal
        product={selectedProduct}
        onClose={() =>
          setSelectedProduct(null)
        }
      />
    </>
  );
}

export default Home;