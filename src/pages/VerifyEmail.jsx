
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [verified, setVerified] = useState(false);
  const [resent, setResent] = useState(false);

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value.slice(-1);
    setOtp(updated);
    setError("");

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();

    if (otp.some((digit) => digit === "")) {
      setError("Please enter all 6 digits.");
      return;
    }

    // Demo only — no real OTP is checked.
    setVerified(true);
  };

  return (
    <div className="auth-page">
      <section className="auth-left">
        <div className="auth-brand">
          <div className="auth-logo"><Sparkles size={22} /></div>
          <span>QuBy OS</span>
        </div>

        <div className="auth-left-content">
          <span className="auth-eyebrow">ONE MORE STEP</span>
          <h1>Trust starts with <em>verification.</em></h1>
          <p>
            A quick email verification helps keep your QuBy workspace
            secure and ready for your next big idea.
          </p>
          <div className="auth-feature">
            <ShieldCheck size={19} />
            <span>A safer space for your business.</span>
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

          {!verified ? (
            <>
              <div className="auth-icon-circle">
                <Mail size={24} />
              </div>

              <span className="auth-eyebrow">EMAIL VERIFICATION</span>
              <h2>Verify your email</h2>
              <p className="auth-description">
                We've sent a 6-digit verification code to your email address.
                Enter it below to continue.
              </p>

              <form onSubmit={handleVerify}>
                <label>Verification Code</label>

                <div className="otp-inputs">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(e.target.value, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      aria-label={`OTP digit ${index + 1}`}
                    />
                  ))}
                </div>

                {error && <p className="auth-error">{error}</p>}

                <button type="submit" className="auth-submit">
                  Verify Email <ArrowRight size={18} />
                </button>
              </form>

              <p className="auth-resend">
                Didn't receive the code?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setResent(true);
                    setOtp(["", "", "", "", "", ""]);
                    setError("");
                  }}
                >
                  Resend code
                </button>
              </p>

              {resent && (
                <p className="auth-success-note">
                  Demo: resend request received.
                </p>
              )}
            </>
          ) : (
            <div className="auth-success">
              <CheckCircle2 size={46} />
              <span className="auth-eyebrow">VERIFIED</span>
              <h2>Email verified!</h2>
              <p className="auth-description">
                Your demo email verification is complete. You're ready to sign in.
              </p>
              <button
                className="auth-submit"
                onClick={() => navigate("/login")}
              >
                Continue to Sign in <ArrowRight size={18} />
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
