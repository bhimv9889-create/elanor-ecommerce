import { createPortal } from "react-dom";

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  // Rendered via portal into document.body: a fixed-position dialog nested
  // inside an ancestor with backdrop-blur/filter/transform would otherwise be
  // confined to that ancestor's box instead of the full viewport (a CSS
  // containing-block quirk), which is exactly the case for Navbar's header.
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm px-5"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-card bg-ivory border border-sage-soft/40 p-7 shadow-xl"
      >
        <h2 id="confirm-dialog-title" className="font-display text-2xl text-sage-deep mb-2">
          {title}
        </h2>
        {message && <p className="text-sm text-ink/70 leading-relaxed mb-6">{message}</p>}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-full border border-sage-soft px-5 py-3 text-xs tracked-wide uppercase hover:border-ink transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-full bg-ink text-ivory px-5 py-3 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors duration-300 ease-elanor"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
