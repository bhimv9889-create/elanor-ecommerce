import FormField from "./FormField";
import { UPI_APP_ICONS } from "./UpiAppIcons";

const PAYMENT_OPTIONS = [
  { id: "cod", label: "Cash on Delivery" },
  { id: "upi", label: "UPI" },
  { id: "card", label: "Credit / Debit Card" },
];

const UPI_APPS = [
  { id: "googlepay", label: "Google Pay" },
  { id: "phonepe", label: "PhonePe" },
  { id: "paytm", label: "Paytm" },
  { id: "bhim", label: "BHIM" },
  { id: "amazonpay", label: "Amazon Pay" },
  { id: "other", label: "Other UPI ID" },
];

export default function PaymentMethodSelector({ form, onChange, error }) {
  return (
    <section>
      <h2 className="text-xs tracked-wide uppercase text-sage mb-4">Payment Method</h2>
      <div className="space-y-3">
        {PAYMENT_OPTIONS.map((opt) => (
          <label
            key={opt.id}
            className={`flex items-center gap-3 border rounded-full px-5 py-3 cursor-pointer text-sm ${
              form.paymentMethod === opt.id ? "border-ink bg-ink text-ivory" : "border-sage-soft"
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              className="accent-current"
              checked={form.paymentMethod === opt.id}
              onChange={() => onChange("paymentMethod", opt.id)}
            />
            {opt.label}
          </label>
        ))}
      </div>

      {form.paymentMethod === "upi" && (
        <div className="mt-4 pl-2 border-l-2 border-sage-soft/40">
          <p className="text-xs text-ink/60 mb-3">Choose a UPI app</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {UPI_APPS.map((app) => {
              const Icon = UPI_APP_ICONS[app.id];
              return (
                <button
                  type="button"
                  key={app.id}
                  onClick={() => onChange("upiApp", app.id)}
                  className={`flex items-center gap-2 text-[11px] tracked-wide uppercase rounded-full px-4 py-2 border transition-colors ${
                    form.upiApp === app.id
                      ? "bg-ink text-ivory border-ink"
                      : "border-sage-soft text-ink/70 hover:border-ink"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {app.label}
                </button>
              );
            })}
          </div>
          {form.upiApp === "other" && (
            <FormField
              label="UPI ID"
              value={form.upiId}
              onChange={(v) => onChange("upiId", v)}
              error={error}
              className="max-w-xs"
            />
          )}
        </div>
      )}

      <p className="text-xs text-ink/40 mt-3">This is a demo checkout — no real payment is processed.</p>
    </section>
  );
}
