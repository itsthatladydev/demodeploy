import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 bg-zinc-50 px-6 font-sans dark:bg-black">
      <div className="flex flex-col items-center gap-2">
        <p className="text-sm font-medium tracking-wide text-indigo-500 dark:text-indigo-400">
          404
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Page not found
        </h1>
        <p className="mt-2 max-w-sm text-center text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved.
        </p>
      </div>
      <Link
        href="/"
        className="flex h-12 items-center justify-center rounded-full bg-black px-6 text-base font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-300"
      >
        ← Back to Hello World
      </Link>
    </div>
  );
}
