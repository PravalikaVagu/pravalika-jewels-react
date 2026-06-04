import aboutImage from "../assets/images/about-jewels.jpg";

function About() {
  return (
    <section className="about">

      <div className="about-image">
        <img
          src={aboutImage}
          alt="About Pravalika Jewels"
        />
      </div>

      <div className="about-content">
        <h1>About Pravalika Jewels</h1>

        <p>
          At Pravalika Jewels, we believe jewellery is more
          than an accessory—it is a reflection of elegance,
          tradition, and individuality.
        </p>

        <p>
          Our handcrafted collections combine timeless
          artistry with modern sophistication, creating
          pieces that celebrate life's most precious moments.
        </p>

        {/* Highlights */}

        <div className="about-stats">

          <div className="about-stat">
            <h2>20+</h2>
            <p>Years of Experience</p>
          </div>

          <div className="about-stat">
            <h2>100%</h2>
            <p>Premium Quality</p>
          </div>

          <div className="about-stat">
            <h2>2500+</h2>
            <p>Happy Customers</p>
          </div>

          <div className="about-stat">
            <h2>500+</h2>
            <p>Unique Designs</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;