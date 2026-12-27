import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto grid min-h-dvh max-w-xl place-content-center px-6 text-center">
      <p className="text-sm text-fg-3">404</p>
      <h1 className="mt-3 display text-5xl sm:text-6xl">This page doesn’t exist</h1>
      <p className="mt-3 text-fg-2">The link may be old or mistyped.</p>
      <Link href="/" className="mt-8 justify-self-center rounded-full bg-espresso px-6 py-3 font-semibold text-cream">Back to the homepage</Link>
    </main>
  );
}
