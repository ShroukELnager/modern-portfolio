"use client";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ reset }: ErrorPageProps) {
  return (
    <div className="mx-auto flex min-h-[60vh] w-[min(95%,1100px)] flex-col items-center justify-center gap-5 py-24 text-center">
      <h2 className="text-3xl font-semibold text-foreground md:text-4xl">Something went wrong</h2>
      <p className="max-w-xl text-foreground/75">
        We could not load the latest portfolio content right now. Please try again.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-2.5 font-medium text-white"
      >
        Try again
      </button>
    </div>
  );
}
