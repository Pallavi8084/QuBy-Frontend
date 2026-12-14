
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleReset = (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Demo only — no password is actually changed.
    setSuccess(true);
  };

  return (
    <div className="auth-page">
      <section className="auth-left">
        <div className="auth-brand">
          <div className="auth-logo"><Sparkles size={22} /></div>
          <span>QuBy OS</span>
        </div>

        <div className="auth-left-content">
          <span className="auth-eyebrow">SECURE YOUR ACCOUNT</span>
          <h1>New password. <em>Fresh possibilities.</em></h1>
          <p>
            Create a strong new password and get ready to continue
            building your business with QuBy.
          </p>
          <div className="auth-feature">
            <Lock size={19} />
            <span>Your security matters to us.</span>
          </div>
        </div>

        <div className="auth-left-footer">
          © 2026 QuBy OS. All rights reserved.
        </div>
      </section>

      <section className="auth-right">
        <div className="auth-form-container">
          <div className="auth-mobile-brand">
            <Sparkles size={20} /> QuBy OS
          </div>

          {!success ? (
            <>
              <span className="auth-eyebrow">PASSWORD RESET</span>
              <h2>Create new password</h2>
              <p className="auth-description">
                Choose a strong password that you haven't used before.
              </p>

              <form onSubmit={handleReset}>
                <label>New Password</label>
                <div className="auth-input-wrap">
                  <Lock size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="auth-eye"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <label>Confirm New Password</label>
                <div className="auth-input-wrap">
                  <Lock size={18} />
                  <input
                    type={showConfirm ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="auth-eye"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {error && <p className="auth-error">{error}</p>}

                <button type="submit" className="auth-submit">
                  Reset Password <ArrowRight size={18} />
                </button>
              </form>
            </>
          ) : (
            <div className="auth-success">
              <CheckCircle2 size={46} />
              <span className="auth-eyebrow">ALL SET</span>
              <h2>Password updated!</h2>
              <p className="auth-description">
                Your demo password reset is complete. You can now return to sign in.
              </p>
              <button
                className="auth-submit"
                onClick={() => navigate("/login")}
              >
                Go to Sign in <ArrowRight size={18} />
              </button>
            </div>
          )}

          <Link to="/login" className="auth-back-link">
            <ArrowLeft size={16} /> Back to sign in
          </Link>
        </div>
      </section>
    </div>
  );
}
