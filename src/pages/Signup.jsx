
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agree) {
      setError("Please accept the Terms & Conditions.");
      return;
    }

    // Demo signup only — no real account is created.
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <section className="auth-left">
        <div className="auth-brand">
          <div className="auth-logo"><Sparkles size={22} /></div>
          <span>QuBy OS</span>
        </div>

        <div className="auth-left-content">
          <span className="auth-eyebrow">YOUR BUSINESS. YOUR GROWTH.</span>
          <h1>Build something <em>remarkable.</em></h1>
          <p>
            Your business deserves more than ordinary tools.
            Bring everything together with your intelligent business workspace.
          </p>

          <div className="auth-feature">
            <ShieldCheck size={19} />
            <span>One workspace. Endless possibilities.</span>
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

          <span className="auth-eyebrow">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="auth-description">
            Start building and managing your business with QuBy.
          </p>

          <form onSubmit={handleSignup}>
            <label>Full Name</label>
            <div className="auth-input-wrap">
              <User size={18} />
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <label>Email Address</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <label>Password</label>
            <div className="auth-input-wrap">
              <Lock size={18} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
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

            <label>Confirm Password</label>
            <div className="auth-input-wrap">
              <Lock size={18} />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="auth-eye"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <label className="auth-terms">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span>
                I agree to the <a href="#terms">Terms & Conditions</a> and
                <a href="#privacy"> Privacy Policy</a>.
              </span>
            </label>

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit">
              Create Account <ArrowRight size={18} />
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
