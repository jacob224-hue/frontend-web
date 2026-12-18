import { Link } from "react-router-dom";
import { FiArrowRight, FiTool } from "react-icons/fi";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        <div className="hero-content">
          <span className="hero-badge">
            YOUR TRUSTED PHONE STORE
          </span>

          <h1>
            Upgrade Your <br />
            <span>Digital Life.</span>
          </h1>

          <p>
            Discover the latest smartphones, quality accessories
            and professional phone repair services at HOME TOWN GEATES.
          </p>

          <div className="hero-buttons">
            <Link to="/phones" className="shop-btn">
              Shop Phones <FiArrowRight />
            </Link>

            <Link to="/repairs" className="repair-btn">
              <FiTool /> Repair Your Phone
            </Link>
          </div>

          <div className="hero-info">
            <div>
              <h3>100%</h3>
              <span>Quality Products</span>
            </div>

            <div>
              <h3>Expert</h3>
              <span>Phone Repairs</span>
            </div>

            <div>
              <h3>UGX</h3>
              <span>Affordable Prices</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-circle">
            <img
              src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800"
              alt="Premium smartphone"
            />
          </div>

          <div className="hero-offer">
            <span>WELCOME OFFER</span>
            <h3>Great Deals</h3>
            <p>On selected smartphones</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;