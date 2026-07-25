import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "./Icons";

export default function FormField({
  label,
  value,
  onChange,
  error,
  type = "text",
  className = "",
}) {
  const [reveal, setReveal] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && reveal ? "text" : type;

  return (
    <label className={`block ${className}`}>
      <span className="text-xs text-ink/60 mb-1.5 block">{label}</span>
      <div className="relative">
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-xl border px-4 py-3 text-sm bg-white/60 outline-none focus:border-gold ${
            isPassword ? "pr-11" : ""
          } ${error ? "border-red-400" : "border-sage-soft"}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            aria-label={reveal ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink transition-colors"
          >
            {reveal ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <span className="text-xs text-red-600 mt-1 block">{error}</span>}
    </label>
  );
}
