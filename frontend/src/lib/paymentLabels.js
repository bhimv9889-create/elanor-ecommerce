const LABELS = {
  cod: "Cash on Delivery",
  upi: "UPI",
  card: "Credit / Debit Card",
};

export function paymentMethodLabel(id) {
  return LABELS[id] || id;
}
