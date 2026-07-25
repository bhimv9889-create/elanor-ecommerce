import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { forgotPassword, resetPassword } from "../lib/api";
import FormField from "../components/FormField";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState("");
  const [sent, setSent] = useState(false);
  const [maskedEmail, setMaskedEmail] = useState(null);
  const [maskedPhone, setMaskedPhone] = useState(null);
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Reset Password — Élanor";
  }, []);

  async function handleSend(e) {
    e.preventDefault();
    setServerError("");
    const trimmed = identifier.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) && !/^[0-9]{10}$/.test(trimmed.replace(/\D/g, ""))) {
      setErrors({ identifier: "Enter a valid email or 10-digit phone number" });
      return;
    }
    setSubmitting(true);
    try {
      const data = await forgotPassword(trimmed);
      setMaskedEmail(data.maskedEmail || null);
      setMaskedPhone(data.maskedPhone || null);
      setSent(true);
    } catch (err) {
      setServerError(err.message || "Could not send a reset code. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleReset(e) {
    e.preventDefault();
    setServerError("");
    const e2 = {};
    if (code.length !== 6) e2.code = "Enter the 6-digit code";
    if (newPassword.length < 8) e2.newPassword = "At least 8 characters";
    setErrors(e2);
    if (Object.keys(e2).length > 0) return;

    setSubmitting(true);
    try {
      await resetPassword({ identifier: identifier.trim(), code, newPassword });
      navigate("/login");
    } catch (err) {
      setServerError(err.message || "Could not reset your password. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 py-20">
      <h1 className="font-display text-4xl text-sage-deep mb-2 text-center">Reset Password</h1>
      <p className="text-sm text-ink/60 text-center mb-10">
        {sent
          ? maskedEmail
            ? `We've sent a code to ${maskedEmail}${maskedPhone ? ` and ${maskedPhone}` : ""}.`
            : "If an account exists for that email or phone number, we've sent a code to its registered email and phone."
          : "Enter your account email or registered phone number and we'll send a reset code to both."}
      </p>

      {!sent ? (
        <form onSubmit={handleSend} className="space-y-5">
          <FormField
            label="Email or Phone Number"
            value={identifier}
            onChange={setIdentifier}
            error={errors.identifier}
          />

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
            {submitting ? "Sending…" : "Send Reset Code"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleReset} className="space-y-5">
          <FormField
            label="6-Digit Code"
            value={code}
            onChange={(v) => setCode(v.replace(/\D/g, "").slice(0, 6))}
            error={errors.code}
          />
          <FormField
            label="New Password"
            type="password"
            value={newPassword}
            onChange={setNewPassword}
            error={errors.newPassword}
          />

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
            {submitting ? "Resetting…" : "Reset Password"}
          </button>
        </form>
      )}

      <p className="text-sm text-ink/60 text-center mt-8">
        <Link to="/login" className="text-sage-deep underline hover:text-gold">
          Back to Log In
        </Link>
      </p>
    </div>
  );
}
