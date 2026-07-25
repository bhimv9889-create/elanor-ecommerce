import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl text-sage-deep mb-4">
        This ritual doesn't exist. Yet.
      </h1>
      <p className="text-sm text-ink/60 mb-8">
        The page you're looking for couldn't be found.
      </p>
      <Link
        to="/"
        className="inline-block rounded-full bg-ink text-ivory px-7 py-3.5 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
