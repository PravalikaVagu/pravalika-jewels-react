
import logo from "../assets/images/logo.png";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-brand">
          <div className="brand-header">
            <img
              src={logo}
              alt="Pravalika Jewels"
              className="brand-logo"
            />

            <div>
              <h2>Pravalika Jewels</h2>

              <p className="tagline">
                EST. 2005 • HYDERABAD
              </p>
            </div>
          </div>

          <p className="brand-description">
            Where elegance meets timeless luxury.
            Pravalika Jewels crafts premium handcrafted
            jewellery with royal artistry, modern sophistication,
            and exceptional quality for every occasion.
          </p>

          <div className="social-icons">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>

            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </a>

            <a href="mailto:pravalikapatel1403@gmail.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube />
            </a>

            <a href="https://wa.me/919652791403" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp />
            </a>
          </div>

        </div>

        {/* RIGHT */}
        <div className="contact-form-box">
          <h3>Get In Touch</h3>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
            />

            <input
              type="text"
              placeholder="Location"
              required
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              required
            ></textarea>

            <button type="submit">
              Submit Inquiry
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;