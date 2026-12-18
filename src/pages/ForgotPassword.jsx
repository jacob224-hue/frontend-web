import { Link } from "react-router-dom";
import { FiMail } from "react-icons/fi";
import "./ForgotPassword.css";

function ForgotPassword() {
  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">
          <h1>HOME TOWN <span>GEATES</span></h1>
          <p>Forgot your password?</p>
        </div>

        <p className="forgot-description">
          Enter your registered email address.
          We will send you instructions to reset your password.
        </p>

        <form>
          <div className="auth-input">
            <FiMail />
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <button type="submit" className="auth-button">
            Send Reset Link
          </button>
        </form>

        <p className="auth-switch">
          Remember your password?
          <Link to="/login"> Login</Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;