import Link from "next/link";

const reasons = [
  {
    title: "Prove the pipeline first",
    body: "Deploying a Hello World app validates your build, hosting, and domain setup end-to-end before a single feature exists.",
  },
  {
    title: "Debugging stays easy",
    body: "When almost nothing is there, a broken deploy has an obvious cause. Fixing config issues on a scaffold beats untangling them under a mountain of code.",
  },
  {
    title: "Set up everything once",
    body: "CI/CD, environment variables, secrets, and monitoring get wired up while the surface area is tiny — so they're ready when real work lands.",
  },
  {
    title: "A working baseline",
    body: "Every later change is measured against a known-good deploy. If something breaks, you know it was your last commit, not the platform.",
  },
  {
    title: "Ship the feedback loop",
    body: "A live URL from day one means you build, deploy, and see results continuously instead of saving integration pain for the end.",
  },
];

export default function Why() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Deploy the scaffold first
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Before building the full thing, ship a Hello World app. Here&apos;s
            why getting a bare-bones project live early pays off.
          </p>
        </div>

        <ul className="flex w-full flex-col gap-4">
          {reasons.map((reason) => (
            <li
              key={reason.title}
              className="rounded-xl border border-black/[.08] bg-white p-6 text-left dark:border-white/[.145] dark:bg-zinc-950"
            >
              <h2 className="text-lg font-medium text-black dark:text-zinc-50">
                {reason.title}
              </h2>
              <p className="mt-2 leading-7 text-zinc-600 dark:text-zinc-400">
                {reason.body}
              </p>
            </li>
          ))}
        </ul>

        <Link
          href="/"
          className="text-base font-medium text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-400"
        >
          ← Back to Hello World
        </Link>
      </main>
    </div>
  );
}
