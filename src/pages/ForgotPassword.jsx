
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Mail, Sparkles, CheckCircle2 } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="auth-page">
      <section className="auth-left">
        <div className="auth-brand">
          <div className="auth-logo"><Sparkles size={22} /></div>
          <span>QuBy OS</span>
        </div>

        <div className="auth-left-content">
          <span className="auth-eyebrow">ACCOUNT RECOVERY</span>
          <h1>A fresh start is <em>one step away.</em></h1>
          <p>
            Don't worry. It happens. Follow a few simple steps
            to get back into your business workspace.
          </p>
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

          {!submitted ? (
            <>
              <span className="auth-eyebrow">PASSWORD RECOVERY</span>
              <h2>Forgot your password?</h2>
              <p className="auth-description">
                Enter your registered email address. We'll guide you
                through the password reset process.
              </p>

              <form onSubmit={handleSubmit}>
                <label>Email Address</label>
                <div className="auth-input-wrap">
                  <Mail size={18} />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="auth-submit">
                  Continue <ArrowRight size={18} />
                </button>
              </form>
            </>
          ) : (
            <div className="auth-success">
              <CheckCircle2 size={46} />
              <span className="auth-eyebrow">REQUEST RECEIVED</span>
              <h2>Check your inbox</h2>
              <p className="auth-description">
                If an account exists for <strong>{email}</strong>,
                you'll receive password reset instructions.
              </p>
              <button
                className="auth-submit"
                onClick={() => setSubmitted(false)}
              >
                Try another email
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
