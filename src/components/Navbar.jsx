import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
  FiSmartphone
} from "react-icons/fi";

import { useCart } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          <FiSmartphone />
          <span>HOME TOWN <strong>GEATES</strong></span>
        </Link>

        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search phones and accessories..."
          />
          <button><FiSearch /></button>
        </div>

        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/phones" onClick={() => setMenuOpen(false)}>Phones</Link>
          <Link to="/accessories" onClick={() => setMenuOpen(false)}>Accessories</Link>
          <Link to="/repairs" onClick={() => setMenuOpen(false)}>Phone Repairs</Link>
        </div>

        <div className="navbar-actions">

          <Link to="/login" className="account-button">
            <FiUser />
            <span>Account</span>
          </Link>

          <Link to="/cart" className="cart-button">
            <FiShoppingCart />
            <span>Cart</span>

            {totalItems > 0 && (
              <span className="cart-count">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;