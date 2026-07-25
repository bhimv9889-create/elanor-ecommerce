import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { sendPhoneOtp, verifyPhoneOtp } from "../lib/api";
import FormField from "../components/FormField";
import OtpModal from "../components/OtpModal";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [conflictField, setConflictField] = useState(null); // "email" | "phone" | null
  const [submitting, setSubmitting] = useState(false);
  const [otpModalOpen, setOtpModalOpen] = useState(false);

  useEffect(() => {
    document.title = "Create Account — Élanor";
  }, []);

  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email";
    if (!/^[0-9]{10}$/.test(phone.replace(/\D/g, ""))) e.phone = "Enter a valid 10-digit phone number";
    if (password.length < 8) e.password = "At least 8 characters";
    return e;
  }

  async function handleCreateAccountClick(e) {
    e.preventDefault();
    setServerError("");
    setConflictField(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await sendPhoneOtp(phone);
      setOtpModalOpen(true);
    } catch (err) {
      setServerError(err.message || "Could not send a verification code. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePhoneVerified() {
    setServerError("");
    setSubmitting(true);
    try {
      await signup(name, email, phone, password);
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(err.message || "Could not create your account. Please try again.");
      setConflictField(err.status === 409 ? err.field || "email" : null);
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 py-20">
      <h1 className="font-display text-4xl text-sage-deep mb-2 text-center">Create Account</h1>
      <p className="text-sm text-ink/60 text-center mb-10">
        Sign up to continue to checkout.
      </p>

      <form onSubmit={handleCreateAccountClick} className="space-y-5">
        <FormField label="Full Name" value={name} onChange={setName} error={errors.name} />
        <FormField label="Email" type="email" value={email} onChange={setEmail} error={errors.email} />
        <FormField label="Phone" type="tel" value={phone} onChange={setPhone} error={errors.phone} />
        <FormField
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />

        {serverError && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
            <p>{serverError}</p>
            {conflictField && (
              <p className="mt-2">
                <Link to="/login" state={location.state} className="underline hover:text-red-900">
                  Log in
                </Link>{" "}
                instead, or{" "}
                <Link to="/forgot-password" className="underline hover:text-red-900">
                  reset your password using your registered{" "}
                  {conflictField === "phone" ? "phone number" : "email"}
                </Link>{" "}
                if you don't remember it.
              </p>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-ink text-ivory px-6 py-3.5 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors duration-300 ease-elanor disabled:opacity-60"
        >
          {submitting ? "Please Wait…" : "Create Account"}
        </button>
      </form>

      <p className="text-sm text-ink/60 text-center mt-8">
        Already have an account?{" "}
        <Link to="/login" state={location.state} className="text-sage-deep underline hover:text-gold">
          Log in
        </Link>
      </p>

      <OtpModal
        open={otpModalOpen}
        title="Verify Your Phone"
        description={`Enter the 6-digit code we sent to ${phone}.`}
        onConfirm={(code) => verifyPhoneOtp(phone, code)}
        onVerified={handlePhoneVerified}
        onResend={() => sendPhoneOtp(phone)}
        onClose={() => setOtpModalOpen(false)}
      />
    </div>
  );
}
