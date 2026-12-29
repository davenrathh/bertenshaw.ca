import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-4xl font-bold text-brand sm:text-5xl">Page not found</h1>
      <p className="mt-6 text-lg">
        <Link className="underline underline-offset-4" href="/">
          Go to the home page
        </Link>
      </p>
    </>
  );
}
