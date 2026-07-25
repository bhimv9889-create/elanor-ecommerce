// In-memory OTP store, keyed by an arbitrary identifier string (an email
// address or a normalized phone number). Used for signup email/phone
// verification and password reset. Fine for a single-process demo; a real
// multi-instance deployment would need this in Redis or the database instead.

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes to enter the code
const VERIFIED_TTL_MS = 30 * 60 * 1000; // verification stays valid for 30 minutes
const RESEND_COOLDOWN_MS = 30 * 1000;
const MAX_ATTEMPTS = 5;

const pending = new Map(); // email -> { code, expiresAt, attempts, lastSentAt }
const verified = new Map(); // email -> verifiedUntil

function generateCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function canResend(email) {
  const entry = pending.get(email);
  if (!entry) return true;
  return Date.now() - entry.lastSentAt >= RESEND_COOLDOWN_MS;
}

function createOtp(email) {
  const code = generateCode();
  pending.set(email, {
    code,
    expiresAt: Date.now() + OTP_TTL_MS,
    attempts: 0,
    lastSentAt: Date.now(),
  });
  return code;
}

function verifyOtp(email, code) {
  const entry = pending.get(email);
  if (!entry) return { ok: false, reason: "No verification code was sent to this email." };
  if (Date.now() > entry.expiresAt) {
    pending.delete(email);
    return { ok: false, reason: "This code has expired. Request a new one." };
  }
  if (entry.attempts >= MAX_ATTEMPTS) {
    pending.delete(email);
    return { ok: false, reason: "Too many incorrect attempts. Request a new code." };
  }
  if (entry.code !== code) {
    entry.attempts += 1;
    return { ok: false, reason: "Incorrect code." };
  }

  pending.delete(email);
  verified.set(email, Date.now() + VERIFIED_TTL_MS);
  return { ok: true };
}

function isVerified(identifier) {
  const verifiedUntil = verified.get(identifier);
  if (!verifiedUntil) return false;
  if (Date.now() > verifiedUntil) {
    verified.delete(identifier);
    return false;
  }
  return true;
}

module.exports = { createOtp, verifyOtp, isVerified, canResend };
