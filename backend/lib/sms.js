// Sends the order confirmation text message via Twilio.
// Falls back to logging the message to the console when Twilio env vars
// aren't configured, so checkout keeps working in local/demo setups.

let client;

function getClient() {
  if (client !== undefined) return client;

  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM_NUMBER } = process.env;
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_FROM_NUMBER) {
    client = null;
    return client;
  }

  const twilio = require("twilio");
  client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
  return client;
}

// Assumes 10-digit Indian mobile numbers when no country code is given.
function toE164(phone) {
  const digits = String(phone).replace(/\D/g, "");
  if (phone.trim().startsWith("+")) return `+${digits}`;
  if (digits.length === 10) return `+91${digits}`;
  return `+${digits}`;
}

async function sendOrderConfirmationSms({ phone, orderNumber, total }) {
  const body = `Élanor: Your order ${orderNumber} is confirmed — total ₹${total}. We'll ship it within 2–4 business days. Thank you for your ritual!`;
  return sendSms(phone, body);
}

async function sendOtpSms({ phone, code }) {
  const body = `Élanor: Your verification code is ${code}. It expires in 10 minutes.`;
  return sendSms(phone, body);
}

async function sendSms(phone, body) {
  const to = toE164(phone);
  const twilioClient = getClient();

  if (!twilioClient) {
    console.log(`[sms] Twilio not configured — would send to ${to}:\n${body}`);
    return { simulated: true };
  }

  return twilioClient.messages.create({
    body,
    from: process.env.TWILIO_FROM_NUMBER,
    to,
  });
}

module.exports = { sendOrderConfirmationSms, sendOtpSms, toE164 };
