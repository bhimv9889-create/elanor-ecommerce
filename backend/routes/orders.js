const express = require("express");
const { getDb } = require("../lib/db");
const { sendOrderConfirmationEmail } = require("../lib/mailer");
const { sendOrderConfirmationSms } = require("../lib/sms");
const { requireAuth } = require("../lib/auth");
const { buildTracking } = require("../lib/tracking");

const router = express.Router();

function generateOrderNumber() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const stamp = Date.now().toString().slice(-6);
  return `ELN-${stamp}${rand}`;
}

router.post("/", requireAuth, async (req, res) => {
  const {
    customerName,
    email,
    phone,
    addressLine1,
    addressLine2,
    city,
    state,
    pincode,
    items,
    paymentMethod,
  } = req.body || {};

  if (
    !customerName ||
    !email ||
    !phone ||
    !addressLine1 ||
    !city ||
    !state ||
    !pincode ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    return res.status(400).json({ error: "Missing required order fields." });
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal >= 599 ? 0 : 49;
  const total = subtotal + shipping;
  const orderNumber = generateOrderNumber();

  try {
    const db = getDb();
    const insert = db.prepare(`
      INSERT INTO orders
        (order_number, customer_name, email, phone, address_line1, address_line2,
         city, state, pincode, items, subtotal, shipping, total, payment_method, status, user_id)
      VALUES
        (@orderNumber, @customerName, @email, @phone, @addressLine1, @addressLine2,
         @city, @state, @pincode, @items, @subtotal, @shipping, @total, @paymentMethod, 'placed', @userId)
    `);

    insert.run({
      orderNumber,
      customerName,
      email,
      phone,
      addressLine1,
      addressLine2: addressLine2 || "",
      city,
      state,
      pincode,
      items: JSON.stringify(items),
      subtotal,
      shipping,
      total,
      paymentMethod: paymentMethod || "cod",
      userId: req.user.id,
    });

    const notifications = await Promise.allSettled([
      sendOrderConfirmationEmail({ orderNumber, customerName, email, items, subtotal, shipping, total }),
      sendOrderConfirmationSms({ phone, orderNumber, total }),
    ]);
    notifications.forEach((result, i) => {
      if (result.status === "rejected") {
        const channel = i === 0 ? "email" : "sms";
        console.error(`Order ${orderNumber}: ${channel} notification failed:`, result.reason);
      }
    });

    res.json({ orderNumber, subtotal, shipping, total });
  } catch (err) {
    console.error("Order creation failed:", err);
    res.status(500).json({ error: "Could not place order. Please try again." });
  }
});

router.get("/mine", requireAuth, (req, res) => {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC")
    .all(req.user.id);

  res.json({
    orders: rows.map((row) => ({
      orderNumber: row.order_number,
      items: JSON.parse(row.items),
      subtotal: row.subtotal,
      shipping: row.shipping,
      total: row.total,
      paymentMethod: row.payment_method,
      status: row.status,
      createdAt: row.created_at,
      ...buildTracking(row.created_at),
    })),
  });
});

router.get("/:orderNumber", requireAuth, (req, res) => {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM orders WHERE order_number = ?")
    .get(req.params.orderNumber);

  // 404 (not 403) for someone else's order, so this can't be used to
  // enumerate order numbers that exist but belong to other accounts.
  if (!row || row.user_id !== req.user.id) {
    return res.status(404).json({ error: "Order not found" });
  }

  res.json({
    orderNumber: row.order_number,
    customerName: row.customer_name,
    email: row.email,
    phone: row.phone,
    addressLine1: row.address_line1,
    addressLine2: row.address_line2,
    city: row.city,
    state: row.state,
    pincode: row.pincode,
    items: JSON.parse(row.items),
    subtotal: row.subtotal,
    shipping: row.shipping,
    total: row.total,
    paymentMethod: row.payment_method,
    status: row.status,
    createdAt: row.created_at,
    ...buildTracking(row.created_at),
  });
});

module.exports = router;
