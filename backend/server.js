require("dotenv").config();

const express = require("express");
const cors = require("cors");
const productsRouter = require("./routes/products");
const ordersRouter = require("./routes/orders");
const otpRouter = require("./routes/otp");
const authRouter = require("./routes/auth");
const wishlistRouter = require("./routes/wishlist");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/otp", otpRouter);
app.use("/api/auth", authRouter);
app.use("/api/wishlist", wishlistRouter);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`Élanor API listening on http://localhost:${PORT}`);
});
