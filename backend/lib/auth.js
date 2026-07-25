// Password hashing + JWT issuing/verification for user accounts.
// JWT is stored client-side in localStorage (see frontend AuthContext) and
// sent back as a Bearer token — no server-side session state to manage.

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const BCRYPT_COST = 10;
const JWT_EXPIRES_IN = "7d";

const JWT_SECRET =
  process.env.JWT_SECRET ||
  (() => {
    console.warn(
      "[auth] JWT_SECRET not set — using an insecure development default. " +
        "Set JWT_SECRET in backend/.env for anything beyond local demo use."
    );
    return "elanor-dev-secret-change-me";
  })();

function hashPassword(password) {
  return bcrypt.hash(password, BCRYPT_COST);
}

function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email, name: user.name }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Please log in to continue." });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.sub, email: payload.email, name: payload.name };
    next();
  } catch (err) {
    res.status(401).json({ error: "Your session has expired. Please log in again." });
  }
}

module.exports = { hashPassword, verifyPassword, signToken, requireAuth };
