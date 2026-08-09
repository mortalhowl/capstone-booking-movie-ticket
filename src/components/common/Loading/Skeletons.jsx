import { motion } from "framer-motion";

const shimmerVariants = {
  initial: { opacity: 0.3 },
  animate: {
    opacity: [0.3, 0.7, 0.3],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export function HeroBannerSkeleton() {
  return (
    <div className="relative w-full max-w-6xl mx-auto h-[320px] sm:h-[420px] md:h-[480px] rounded-3xl bg-slate-900/80 border border-slate-800/80 overflow-hidden my-6 p-6 flex flex-col justify-end">
      <motion.div
        variants={shimmerVariants}
        initial="initial"
        animate="animate"
        className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900"
      />
      <div className="relative z-10 space-y-4 max-w-xl">
        <div className="h-6 w-32 bg-cyan-500/20 rounded-full animate-pulse" />
        <div className="h-10 w-3/4 bg-slate-700/60 rounded-xl animate-pulse" />
        <div className="h-4 w-full bg-slate-700/40 rounded-lg animate-pulse" />
        <div className="h-4 w-2/3 bg-slate-700/40 rounded-lg animate-pulse" />
        <div className="flex gap-4 pt-2">
          <div className="h-12 w-36 bg-cyan-500/30 rounded-xl animate-pulse" />
          <div className="h-12 w-36 bg-slate-800 rounded-xl border border-slate-700 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function MovieCardSkeleton() {
  return (
    <div className="relative bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden p-3 flex flex-col space-y-3 shadow-lg">
      <div className="relative w-full aspect-[2/3] bg-slate-800/80 rounded-xl overflow-hidden">
        <motion.div
          variants={shimmerVariants}
          initial="initial"
          animate="animate"
          className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-800 to-slate-900"
        />
        <div className="absolute top-2 right-2 w-10 h-6 bg-slate-700/80 rounded-full" />
      </div>
      <div className="space-y-2 pt-1">
        <div className="h-5 w-5/6 bg-slate-700/60 rounded" />
        <div className="flex justify-between items-center pt-1">
          <div className="h-4 w-1/3 bg-slate-800 rounded" />
          <div className="h-4 w-1/4 bg-slate-800 rounded" />
        </div>
      </div>
    </div>
  );
}

export function MovieListSkeleton({ count = 10 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <MovieCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export function MovieInfoSkeleton() {
  return (
    <div className="relative w-full min-h-[450px] bg-slate-950/90 border-b border-slate-800 py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="w-64 sm:w-72 aspect-[2/3] mx-auto bg-slate-800 rounded-2xl border border-slate-700/80 overflow-hidden relative">
          <motion.div
            variants={shimmerVariants}
            initial="initial"
            animate="animate"
            className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900"
          />
        </div>
        <div className="md:col-span-2 space-y-4">
          <div className="h-6 w-28 bg-cyan-500/20 rounded-full animate-pulse" />
          <div className="h-10 w-3/4 bg-slate-800 rounded-xl animate-pulse" />
          <div className="flex gap-4">
            <div className="h-5 w-24 bg-slate-800 rounded animate-pulse" />
            <div className="h-5 w-24 bg-slate-800 rounded animate-pulse" />
          </div>
          <div className="h-20 w-full bg-slate-900 border border-slate-800 rounded-xl p-4 animate-pulse" />
          <div className="flex gap-4 pt-4">
            <div className="h-12 w-40 bg-gradient-to-r from-cyan-500/30 to-blue-600/30 rounded-xl animate-pulse" />
            <div className="h-12 w-40 bg-slate-800 rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CinemaScheduleSkeleton() {
  return (
    <div className="w-full bg-slate-900/70 border border-slate-800/80 rounded-3xl p-6 space-y-6">
      <div className="flex gap-4 overflow-x-auto pb-2 border-b border-slate-800">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="w-16 h-16 bg-slate-800/80 rounded-2xl shrink-0 animate-pulse border border-slate-700/50"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-16 w-full bg-slate-800/60 rounded-xl border border-slate-700/40 animate-pulse"
            />
          ))}
        </div>
        <div className="lg:col-span-2 space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-3"
            >
              <div className="h-6 w-1/2 bg-slate-800 rounded animate-pulse" />
              <div className="flex flex-wrap gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-10 w-24 bg-cyan-950/40 border border-cyan-500/20 rounded-lg animate-pulse"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SeatMapSkeleton() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-slate-950/80 border border-slate-800 rounded-3xl p-6 flex flex-col items-center space-y-8">
        <div className="w-3/4 h-8 bg-cyan-500/20 rounded-full border border-cyan-500/30 animate-pulse shadow-[0_0_15px_rgba(6,182,212,0.2)]" />
        <div className="grid grid-cols-10 gap-2 w-full max-w-xl">
          {Array.from({ length: 60 }).map((_, idx) => (
            <div
              key={idx}
              className="w-full aspect-square bg-slate-800/80 rounded-md border border-slate-700/50 animate-pulse"
            />
          ))}
        </div>
      </div>
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-6 h-fit">
        <div className="h-8 w-3/4 bg-slate-800 rounded animate-pulse" />
        <div className="space-y-3">
          <div className="h-4 w-full bg-slate-800/60 rounded animate-pulse" />
          <div className="h-4 w-2/3 bg-slate-800/60 rounded animate-pulse" />
        </div>
        <div className="h-12 w-full bg-cyan-600/30 rounded-2xl border border-cyan-500/40 animate-pulse" />
      </div>
    </div>
  );
}
