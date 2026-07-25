export default function OrderTracker({ steps }) {
  return (
    <div className="flex items-start">
      {steps.map((step, i) => (
        <div key={step.key} className="flex-1 flex flex-col items-center relative">
          {i < steps.length - 1 && (
            <div
              className={`absolute top-3 left-1/2 w-full h-0.5 ${
                step.completed ? "bg-sage-deep" : "bg-sage-soft/40"
              }`}
            />
          )}
          <div
            className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center text-[11px] border-2 ${
              step.completed
                ? "bg-sage-deep border-sage-deep text-ivory"
                : step.current
                ? "border-sage-deep text-sage-deep bg-ivory"
                : "border-sage-soft/50 text-ink/30 bg-ivory"
            }`}
          >
            {step.completed ? "✓" : ""}
          </div>
          <span
            className={`mt-2 text-[10px] tracked-wide uppercase text-center px-1 ${
              step.completed || step.current ? "text-sage-deep" : "text-ink/40"
            }`}
          >
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
}
