function Reviews() {
  const reviews = [
    {
      name: "Priya Sharma",
      review:
        "Beautiful jewellery and excellent quality. Highly recommended.",
      rating: "★★★★★",
    },
    {
      name: "Anjali Reddy",
      review:
        "Fast delivery and premium finish. Loved the necklace.",
      rating: "★★★★★",
    },
    {
      name: "Meghana Patel",
      review:
        "Elegant designs and affordable pricing.",
      rating: "★★★★☆",
    },
    {
      name: "Sneha Verma",
      review:
        "Amazing craftsmanship and customer support.",
      rating: "★★★★★",
    },
  ];

  return (
    <section className="reviews-page">

      <h1>Customer Reviews</h1>

      {/* Statistics */}
      <div className="review-stats">

        <div className="stat-card">
          <h2>4.9 ⭐</h2>
          <p>Average Rating</p>
        </div>

        <div className="stat-card">
          <h2>2,500+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="stat-card">
          <h2>1,200+</h2>
          <p>Verified Reviews</p>
        </div>

      </div>

      {/* Reviews */}
      <div className="review-container">
        {reviews.map((item, index) => (
          <div
            key={index}
            className="review-card"
          >
            <h3>{item.name}</h3>

            <span className="stars">
              {item.rating}
            </span>

            <p>{item.review}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Reviews;