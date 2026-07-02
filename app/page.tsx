import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 bg-zinc-50 px-6 font-sans dark:bg-black">
      <div className="flex flex-col items-center gap-2">
        <p className="text-sm font-medium tracking-wide text-indigo-500 dark:text-indigo-400">
          @itsthatladydev
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Hello World
        </h1>
      </div>
      <Link
        href="/why"
        className="flex h-12 items-center justify-center rounded-full bg-black px-6 text-base font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-300"
      >
        Why start here? →
      </Link>
    </div>
  );
}
