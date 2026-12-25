import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">404</p>
      <h1 className="display mt-4 text-6xl">This page drifted away.</h1>
      <Link href="/" className="mt-8 rounded-full bg-[var(--gold)] px-6 py-3 text-[#1a140c]">
        Return home
      </Link>
    </div>
  );
}
