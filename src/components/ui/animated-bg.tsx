export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute left-[-10%] top-[-10%] h-[28rem] w-[28rem] animate-pulse rounded-full bg-fuchsia-500/25 blur-3xl" />
      <div className="absolute right-[-10%] top-[15%] h-[24rem] w-[24rem] animate-pulse rounded-full bg-violet-500/20 blur-3xl [animation-delay:500ms]" />
      <div className="absolute bottom-[-5%] left-[25%] h-[22rem] w-[22rem] animate-pulse rounded-full bg-purple-500/20 blur-3xl [animation-delay:1000ms]" />
    </div>
  );
}
