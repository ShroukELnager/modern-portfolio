export default function Loading() {
  return (
    <div className="mx-auto w-[min(95%,1100px)] py-24">
      <div className="h-14 w-2/3 animate-pulse rounded-xl bg-black/10 dark:bg-white/10" />
      <div className="mt-5 h-6 w-full animate-pulse rounded-xl bg-black/10 dark:bg-white/10" />
      <div className="mt-3 h-6 w-11/12 animate-pulse rounded-xl bg-black/10 dark:bg-white/10" />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div className="h-56 animate-pulse rounded-2xl bg-black/10 dark:bg-white/10" />
        <div className="h-56 animate-pulse rounded-2xl bg-black/10 dark:bg-white/10" />
        <div className="h-56 animate-pulse rounded-2xl bg-black/10 dark:bg-white/10" />
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="h-40 animate-pulse rounded-2xl bg-black/10 dark:bg-white/10" />
        <div className="h-40 animate-pulse rounded-2xl bg-black/10 dark:bg-white/10" />
      </div>
    </div>
  );
}
