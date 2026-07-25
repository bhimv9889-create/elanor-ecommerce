import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import FormField from "../components/FormField";
import OtpModal from "../components/OtpModal";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9]{10}$/;

export default function Login() {
  const { requestLogin, completeLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [otp, setOtp] = useState(null); // { channel, target }

  useEffect(() => {
    document.title = "Log In — Élanor";
  }, []);

  function validate() {
    const e = {};
    const trimmed = identifier.trim();
    if (!EMAIL_RE.test(trimmed) && !PHONE_RE.test(trimmed.replace(/\D/g, ""))) {
      e.identifier = "Enter a valid email or 10-digit phone number";
    }
    if (!password) e.password = "Required";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const data = await requestLogin(identifier, password);
      setOtp({ channel: data.channel, target: data.target });
    } catch (err) {
      setServerError(err.message || "Could not log in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 py-20">
      <h1 className="font-display text-4xl text-sage-deep mb-2 text-center">Welcome Back</h1>
      <p className="text-sm text-ink/60 text-center mb-10">
        Log in to continue to checkout.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormField
          label="Email or Phone Number"
          value={identifier}
          onChange={setIdentifier}
          error={errors.identifier}
        />
        <FormField
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
        <p className="text-right -mt-2">
          <Link to="/forgot-password" className="text-xs text-sage-deep underline hover:text-gold">
            Forgot password?
          </Link>
        </p>

        {serverError && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-ink text-ivory px-6 py-3.5 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors duration-300 ease-elanor disabled:opacity-60"
        >
          {submitting ? "Please Wait…" : "Log In"}
        </button>
      </form>

      <p className="text-sm text-ink/60 text-center mt-8">
        New to Élanor?{" "}
        <Link to="/signup" state={location.state} className="text-sage-deep underline hover:text-gold">
          Create an account
        </Link>
      </p>

      <OtpModal
        open={Boolean(otp)}
        title="Verify It's You"
        description={
          otp && `Enter the 6-digit code we sent to your ${otp.channel === "email" ? "email" : "phone"} (${otp.target}).`
        }
        onConfirm={(code) => completeLogin(identifier, code)}
        onVerified={() => navigate(from, { replace: true })}
        onResend={() => requestLogin(identifier, password)}
        onClose={() => setOtp(null)}
      />
    </div>
  );
}
