
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  Lock,
  Sparkles,
  ShieldCheck
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    // Frontend demo login
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <Sparkles size={21} />
          </div>
          <span>QuBy<span className="auth-brand-dot">.</span></span>
        </div>

        <div className="auth-content">
          <span className="auth-eyebrow">
            <span className="auth-eyebrow-dot"></span>
            YOUR BUSINESS, REIMAGINED
          </span>

          <h1>
            Think bigger.
            <br />
            Build <span>smarter.</span>
            <br />
            Grow faster.
          </h1>

          <p>
            Your intelligent business workspace.
            Everything you need to plan, create and
            grow — all in one place.
          </p>

          <div className="auth-visual">
            <div className="auth-visual-orbit orbit-a"></div>
            <div className="auth-visual-orbit orbit-b"></div>
            <div className="auth-visual-core">
              <Sparkles size={38} />
            </div>
            <div className="auth-floating-card floating-card-one">
              <span className="auth-floating-icon"><Sparkles size={15} /></span>
              <span>
                <strong>AI Powered</strong>
                <small>Smarter decisions</small>
              </span>
            </div>
            <div className="auth-floating-card floating-card-two">
              <span className="auth-floating-icon"><ShieldCheck size={15} /></span>
              <span>
                <strong>One Workspace</strong>
                <small>Everything connected</small>
              </span>
            </div>
          </div>
        </div>

        <div className="auth-footer">
          <span>© 2026 QuBy. All rights reserved.</span>
          <span>Built for ambitious minds.</span>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-mobile-brand">
          <div className="auth-brand-icon"><Sparkles size={20} /></div>
          <span>QuBy<span className="auth-brand-dot">.</span></span>
        </div>

        <div className="auth-form-wrapper">
          <div className="auth-form-heading">
            <span className="auth-welcome">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your details to access your workspace.</p>
          </div>

          <form className="auth-form" onSubmit={handleLogin}>
            <div className="auth-field">
              <label htmlFor="login-email">Email address</label>
              <div className="auth-input-wrap">
                <Mail size={17} />
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="login-password">Password</label>
                <Link to="/forgot-password">Forgot password?</Link>
              </div>

              <div className="auth-input-wrap">
                <Lock size={17} />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="auth-eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <label className="auth-remember">
              <input type="checkbox" />
              <span>Remember me for 30 days</span>
            </label>

            <button type="submit" className="auth-submit">
              Sign in to workspace
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="auth-divider">
            <span></span>
            <small>NEW TO QUBY?</small>
            <span></span>
          </div>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/signup"> Create an account <ArrowRight size={14} /></Link>
          </p>

          <div className="auth-security">
            <ShieldCheck size={15} />
            <span>Your workspace is protected and secure.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
