import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="frame inner-page">
      <div className="page-heading">
        <p className="eyebrow">404</p>
        <h1>Page missing.</h1>
        <Link href="/work" className="text-link">
          Browse the work <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
