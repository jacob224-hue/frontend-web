import { useState } from "react";
import { Link } from "react-router-dom";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import "./ResetPassword.css";

function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">
          <h1>HOME TOWN <span>GEATES</span></h1>
          <p>Create a new password</p>
        </div>

        <form>
          <div className="auth-input">
            <FiLock />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
              minLength="8"
              required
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
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm New Password"
              minLength="8"
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <button type="submit" className="auth-button">
            Reset Password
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

export default ResetPassword;