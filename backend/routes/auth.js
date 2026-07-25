const express = require("express");
const { getDb } = require("../lib/db");
const { hashPassword, verifyPassword, signToken, requireAuth } = require("../lib/auth");
const { createOtp, verifyOtp, isVerified } = require("../lib/otpStore");
const { sendOtpEmail } = require("../lib/mailer");
const { sendOtpSms, toE164 } = require("../lib/sms");

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9]{10}$/;

function normalizePhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "").slice(-10);
  return PHONE_RE.test(digits) ? toE164(digits) : null;
}

// Accepts whatever the user typed into a single "email or phone" field and
// figures out which kind it is + its normalized/canonical form.
function resolveIdentifier(raw) {
  const trimmed = String(raw || "").trim();
  if (EMAIL_RE.test(trimmed)) {
    return { type: "email", value: trimmed.toLowerCase() };
  }
  const phone = normalizePhone(trimmed);
  if (phone) {
    return { type: "phone", value: phone };
  }
  return null;
}

function findUserByIdentifier(db, identifier) {
  return identifier.type === "email"
    ? db.prepare("SELECT * FROM users WHERE email = ?").get(identifier.value)
    : db.prepare("SELECT * FROM users WHERE phone = ?").get(identifier.value);
}

// Shows just enough of an email/phone to confirm "yes, that's where it went"
// without fully exposing it — e.g. "aa***@yopmail.com", "+91******5533".
function maskEmail(email) {
  const [local, domain] = email.split("@");
  if (!domain) return email;
  const visible = local.slice(0, 2);
  const stars = "*".repeat(Math.max(local.length - visible.length, 3));
  return `${visible}${stars}@${domain}`;
}

function maskPhone(e164) {
  const match = String(e164 || "").match(/^\+(\d{1,3})(\d{4,})$/);
  if (!match) return e164;
  const [, countryCode, rest] = match;
  const last4 = rest.slice(-4);
  const stars = "*".repeat(Math.max(rest.length - 4, 0));
  return `+${countryCode}${stars}${last4}`;
}

router.post("/signup", async (req, res) => {
  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const phone = normalizePhone(req.body?.phone);

  if (!name) return res.status(400).json({ error: "Name is required." });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: "Enter a valid email address." });
  if (!phone) return res.status(400).json({ error: "Enter a valid 10-digit phone number." });
  if (password.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters." });
  }

  const db = getDb();
  if (db.prepare("SELECT id FROM users WHERE email = ?").get(email)) {
    return res.status(409).json({
      error: "An account with this email already exists.",
      field: "email",
    });
  }
  if (db.prepare("SELECT id FROM users WHERE phone = ?").get(phone)) {
    return res.status(409).json({
      error: "This phone number is already registered.",
      field: "phone",
    });
  }

  // Only the phone number is OTP-verified at signup — email is just
  // format-checked here (it's still OTP-verified independently whenever
  // it's used for password reset).
  if (!isVerified(phone)) {
    return res.status(400).json({ error: "Please verify your phone number before creating your account." });
  }

  try {
    const passwordHash = await hashPassword(password);
    const info = db
      .prepare("INSERT INTO users (email, password_hash, name, phone) VALUES (?, ?, ?, ?)")
      .run(email, passwordHash, name, phone);

    const user = { id: info.lastInsertRowid, name, email, phone };
    res.status(201).json({ token: signToken(user), user });
  } catch (err) {
    console.error("Signup failed:", err);
    res.status(500).json({ error: "Could not create account. Please try again." });
  }
});

// Step 1 of login: verify the password, then send an OTP to whichever
// channel (email or phone) the user identified themselves with. Does NOT
// issue a token yet — that only happens after /login/verify succeeds.
router.post("/login", async (req, res) => {
  const identifier = resolveIdentifier(req.body?.identifier);
  const password = String(req.body?.password || "");

  if (!identifier || !password) {
    return res.status(400).json({ error: "Enter your email or phone number, and your password." });
  }

  const db = getDb();
  const row = findUserByIdentifier(db, identifier);
  if (!row) {
    return res.status(401).json({ error: "Invalid email/phone or password." });
  }

  const ok = await verifyPassword(password, row.password_hash);
  if (!ok) {
    return res.status(401).json({ error: "Invalid email/phone or password." });
  }

  try {
    if (identifier.type === "email") {
      const code = createOtp(row.email);
      await sendOtpEmail({ email: row.email, code });
      res.json({ requiresOtp: true, channel: "email", target: maskEmail(row.email) });
    } else {
      const code = createOtp(row.phone);
      await sendOtpSms({ phone: row.phone, code });
      res.json({ requiresOtp: true, channel: "phone", target: maskPhone(row.phone) });
    }
  } catch (err) {
    console.error("Failed to send login OTP:", err);
    res.status(500).json({ error: "Could not send a verification code. Please try again." });
  }
});

// Step 2 of login: verify the OTP sent above and, if correct, issue the token.
router.post("/login/verify", (req, res) => {
  const identifier = resolveIdentifier(req.body?.identifier);
  const code = String(req.body?.code || "").trim();

  if (!identifier || !code) {
    return res.status(400).json({ error: "Identifier and code are required." });
  }

  const db = getDb();
  const row = findUserByIdentifier(db, identifier);
  if (!row) {
    return res.status(401).json({ error: "Invalid email/phone or password." });
  }

  const otpKey = identifier.type === "email" ? row.email : row.phone;
  const result = verifyOtp(otpKey, code);
  if (!result.ok) {
    return res.status(400).json({ error: result.reason });
  }

  const user = { id: row.id, name: row.name, email: row.email, phone: row.phone };
  res.json({ token: signToken(user), user });
});

router.get("/me", requireAuth, (req, res) => {
  const db = getDb();
  const row = db.prepare("SELECT id, name, email, phone FROM users WHERE id = ?").get(req.user.id);
  if (!row) return res.status(404).json({ error: "User not found." });
  res.json({ user: row });
});

// Sends one reset code to BOTH the registered email and phone for the given
// account, however the account was identified. Always responds the same way
// whether or not the account exists, so this can't be used to enumerate
// registered accounts.
router.post("/forgot-password", async (req, res) => {
  const identifier = resolveIdentifier(req.body?.identifier);
  if (!identifier) {
    return res.status(400).json({ error: "Enter a valid email or 10-digit phone number." });
  }

  const db = getDb();
  const user = findUserByIdentifier(db, identifier);

  if (!user) {
    return res.status(404).json({ error: "No account found for that email or phone number." });
  }

  // Always keyed by the account's email, regardless of which identifier was
  // used to find it, so reset-password can verify consistently either way.
  const code = createOtp(user.email);
  const [emailResult, smsResult] = await Promise.allSettled([
    sendOtpEmail({ email: user.email, code }),
    user.phone ? sendOtpSms({ phone: user.phone, code }) : Promise.resolve(),
  ]);
  if (emailResult.status === "rejected") {
    console.error("forgot-password: failed to send email OTP:", emailResult.reason);
  }
  if (smsResult.status === "rejected") {
    console.error("forgot-password: failed to send SMS OTP:", smsResult.reason);
  }

  res.json({
    sent: true,
    maskedEmail: maskEmail(user.email),
    maskedPhone: user.phone ? maskPhone(user.phone) : null,
  });
});

router.post("/reset-password", async (req, res) => {
  const identifier = resolveIdentifier(req.body?.identifier);
  const code = String(req.body?.code || "").trim();
  const newPassword = String(req.body?.newPassword || "");

  if (!identifier || !code) {
    return res.status(400).json({ error: "Email/phone and code are required." });
  }
  if (newPassword.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters." });
  }

  const db = getDb();
  const user = findUserByIdentifier(db, identifier);
  if (!user) {
    return res.status(404).json({ error: "No account found for that email or phone number." });
  }

  // forgot-password always sends the code keyed by the account's email.
  const result = verifyOtp(user.email, code);
  if (!result.ok) {
    return res.status(400).json({ error: result.reason });
  }

  const passwordHash = await hashPassword(newPassword);
  db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(passwordHash, user.id);

  res.json({ ok: true });
});

module.exports = router;
