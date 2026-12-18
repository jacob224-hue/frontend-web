import { useState } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">
          <h1>HOME TOWN <span>GEATES</span></h1>
          <p>Create your customer account</p>
        </div>

        <form>
          <div className="auth-input">
            <FiUser />
            <input type="text" placeholder="Full Name" required />
          </div>

          <div className="auth-input">
            <FiMail />
            <input type="email" placeholder="Email Address" required />
          </div>

          <div className="auth-input">
            <FiPhone />
            <input type="tel" placeholder="Phone Number" required />
          </div>

          <div className="auth-input">
            <FiLock />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create Password"
              required
              minLength="8"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <div className="auth-input">
            <FiLock />
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <button type="submit" className="auth-button">
            Create Account
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/" className="back-home">
          Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Register;