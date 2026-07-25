export default function QuantityStepper({ qty, onChange, label = "", theme = "", min = 1 }) {
  const border = theme === "chai" ? "border-chai-gold/40" : "border-sage-soft";

  return (
    <div className={`flex items-center border rounded-full ${border}`}>
      <button
        type="button"
        aria-label={`Decrease quantity${label ? ` of ${label}` : ""}`}
        onClick={() => onChange(Math.max(min, qty - 1))}
        className="w-9 h-9 flex items-center justify-center text-lg"
      >
        −
      </button>
      <span className="w-8 text-center text-sm">{qty}</span>
      <button
        type="button"
        aria-label={`Increase quantity${label ? ` of ${label}` : ""}`}
        onClick={() => onChange(qty + 1)}
        className="w-9 h-9 flex items-center justify-center text-lg"
      >
        +
      </button>
    </div>
  );
}
