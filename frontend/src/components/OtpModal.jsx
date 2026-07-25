import { useState } from "react";
import { createPortal } from "react-dom";

// Generic OTP-entry popup. `onConfirm(code)` should verify the code and
// resolve with whatever the caller wants passed to `onVerified` — it should
// only reject for a bad/expired code, since that's the only failure shown
// inline here. Any error `onVerified` itself doesn't catch is the caller's
// responsibility to surface elsewhere.
export default function OtpModal({ open, title, description, onConfirm, onVerified, onResend, onClose }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  if (!open) return null;

  async function handleConfirm() {
    setError("");
    setVerifying(true);
    try {
      const result = await onConfirm(code);
      setCode("");
      onClose();
      onVerified?.(result);
    } catch (err) {
      setError(err.message || "Incorrect code.");
    } finally {
      setVerifying(false);
    }
  }

  async function handleResend() {
    setError("");
    setResending(true);
    try {
      await onResend();
    } catch (err) {
      setError(err.message || "Could not resend code.");
    } finally {
      setResending(false);
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm px-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="otp-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-card bg-ivory border border-sage-soft/40 p-7 shadow-xl"
      >
        <h2 id="otp-modal-title" className="font-display text-2xl text-sage-deep mb-2">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-ink/70 leading-relaxed mb-5">{description}</p>
        )}
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          autoFocus
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          placeholder="6-digit code"
          className="w-full rounded-xl border border-sage-soft px-4 py-3 text-sm bg-white/60 outline-none focus:border-gold"
        />
        {error && <p className="text-xs text-red-600 mt-2">{error}</p>}

        <div className="flex gap-3 mt-5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full border border-sage-soft px-5 py-3 text-xs tracked-wide uppercase hover:border-ink transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={verifying || code.length !== 6}
            className="flex-1 rounded-full bg-ink text-ivory px-5 py-3 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors duration-300 ease-elanor disabled:opacity-60"
          >
            {verifying ? "Verifying…" : "Confirm"}
          </button>
        </div>
        {onResend && (
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="mt-4 text-xs tracked-wide uppercase text-sage-deep hover:text-gold disabled:opacity-60"
          >
            {resending ? "Resending…" : "Resend Code"}
          </button>
        )}
      </div>
    </div>,
    document.body
  );
}
