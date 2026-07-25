const express = require("express");
const { createOtp, verifyOtp, canResend } = require("../lib/otpStore");
const { sendOtpEmail } = require("../lib/mailer");
const { sendOtpSms, toE164 } = require("../lib/sms");

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9]{10}$/;

router.post("/send", async (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();

  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "Enter a valid email address." });
  }
  if (!canResend(email)) {
    return res.status(429).json({ error: "Please wait a moment before requesting another code." });
  }

  try {
    const code = createOtp(email);
    await sendOtpEmail({ email, code });
    res.json({ sent: true });
  } catch (err) {
    console.error("Failed to send OTP:", err);
    res.status(500).json({ error: "Could not send verification code. Please try again." });
  }
});

router.post("/verify", (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const code = String(req.body?.code || "").trim();

  if (!EMAIL_RE.test(email) || !code) {
    return res.status(400).json({ error: "Email and code are required." });
  }

  const result = verifyOtp(email, code);
  if (!result.ok) {
    return res.status(400).json({ error: result.reason });
  }

  res.json({ verified: true });
});

router.post("/send-phone", async (req, res) => {
  const digits = String(req.body?.phone || "").replace(/\D/g, "").slice(-10);

  if (!PHONE_RE.test(digits)) {
    return res.status(400).json({ error: "Enter a valid 10-digit phone number." });
  }

  const phone = toE164(digits);
  if (!canResend(phone)) {
    return res.status(429).json({ error: "Please wait a moment before requesting another code." });
  }

  try {
    const code = createOtp(phone);
    await sendOtpSms({ phone, code });
    res.json({ sent: true });
  } catch (err) {
    console.error("Failed to send phone OTP:", err);
    res.status(500).json({ error: "Could not send verification code. Please try again." });
  }
});

router.post("/verify-phone", (req, res) => {
  const digits = String(req.body?.phone || "").replace(/\D/g, "").slice(-10);
  const code = String(req.body?.code || "").trim();

  if (!PHONE_RE.test(digits) || !code) {
    return res.status(400).json({ error: "Phone and code are required." });
  }

  const result = verifyOtp(toE164(digits), code);
  if (!result.ok) {
    return res.status(400).json({ error: result.reason });
  }

  res.json({ verified: true });
});

module.exports = router;
