// Sends the order confirmation email via SMTP (nodemailer).
// Falls back to logging the message to the console when SMTP env vars
// aren't configured, so checkout keeps working in local/demo setups.

const nodemailer = require("nodemailer");

let transporter;

function getTransporter() {
  if (transporter !== undefined) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    transporter = null;
    return transporter;
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

function orderEmailBody({ orderNumber, customerName, items, subtotal, shipping, total }) {
  const lines = items.map((i) => `  • ${i.name} × ${i.qty} — ₹${i.price * i.qty}`).join("\n");
  const text = `Hi ${customerName},

Thank you for your order! Your ritual is on its way.

Order Number: ${orderNumber}

${lines}

Subtotal: ₹${subtotal}
Shipping: ${shipping === 0 ? "Free" : `₹${shipping}`}
Total: ₹${total}

We'll process and ship your order within 2–4 business days.

— Élanor Wellness`;

  const html = `
    <p>Hi ${customerName},</p>
    <p>Thank you for your order! Your ritual is on its way.</p>
    <p><strong>Order Number:</strong> ${orderNumber}</p>
    <ul>${items.map((i) => `<li>${i.name} × ${i.qty} — ₹${i.price * i.qty}</li>`).join("")}</ul>
    <p>Subtotal: ₹${subtotal}<br/>Shipping: ${shipping === 0 ? "Free" : `₹${shipping}`}<br/>Total: ₹${total}</p>
    <p>We'll process and ship your order within 2–4 business days.</p>
    <p>— Élanor Wellness</p>
  `;

  return { text, html };
}

async function sendOtpEmail({ email, code }) {
  const from = process.env.SMTP_FROM || "Élanor Wellness <no-reply@elanor.example>";
  const text = `Your Élanor verification code is ${code}. It expires in 10 minutes.\n\nIf you didn't request this, you can ignore this email.`;
  const client = getTransporter();

  if (!client) {
    console.log(`[mailer] SMTP not configured — would send OTP to ${email}: ${code}`);
    return { simulated: true };
  }

  return client.sendMail({
    from,
    to: email,
    subject: `Your Élanor verification code: ${code}`,
    text,
    html: `<p>Your Élanor verification code is <strong>${code}</strong>. It expires in 10 minutes.</p><p>If you didn't request this, you can ignore this email.</p>`,
  });
}

async function sendOrderConfirmationEmail(order) {
  const { text, html } = orderEmailBody(order);
  const from = process.env.SMTP_FROM || "Élanor Wellness <no-reply@elanor.example>";
  const client = getTransporter();

  if (!client) {
    console.log(
      `[mailer] SMTP not configured — would send order confirmation to ${order.email}:\n${text}`
    );
    return { simulated: true };
  }

  return client.sendMail({
    from,
    to: order.email,
    subject: `Your Élanor order ${order.orderNumber} is confirmed`,
    text,
    html,
  });
}

module.exports = { sendOrderConfirmationEmail, sendOtpEmail };
