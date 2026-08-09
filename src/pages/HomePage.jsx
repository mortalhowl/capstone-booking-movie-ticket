import useBanner from "@/features/banner/hooks/useBanner";
import useMovies from "@/features/movie/hooks/useMovies";
import HeroBanner from "@/features/banner";
import MovieList from "@/features/movie/components/MovieList";
import { useMemo, useState } from "react";
import { Film, Flame, Sparkles, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  const {
    data: banners,
    loading: loadingBanner,
    error: bannerError,
  } = useBanner();

  const bannerData = useMemo(() => {
    if (banners && banners.length > 0 && banners.length < 6) {
      return [...banners, ...banners, ...banners];
    }
    return banners || [];
  }, [banners]);

  const {
    upcomingMovies,
    nowPlaying,
    loading: loadingMovie,
    error: errorMovie,
  } = useMovies();

  const [activeMovieTab, setActiveMovieTab] = useState("nowPlaying");
  const [viewMore, setViewMore] = useState(false);

  const filteredMovies =
    activeMovieTab === "nowPlaying"
      ? viewMore
        ? nowPlaying
        : nowPlaying.slice(0, 10)
      : viewMore
        ? upcomingMovies
        : upcomingMovies.slice(0, 10);

  return (
    <div className="space-y-8 pb-16">
      <HeroBanner
        data={bannerData}
        loading={loadingBanner}
        error={bannerError}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-slate-800/80 pb-6 mb-8 gap-4">
          <div className="hidden md:flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                Danh Sách Phim <Sparkles className="w-4 h-4 text-cyan-400" />
              </h2>
              <p className="text-xs text-slate-400">
                Cập nhật liên tục lịch chiếu các bộ phim hot nhất
              </p>
            </div>
          </div>

          <div className="flex items-center p-1 bg-slate-900/90 border border-slate-800 rounded-2xl backdrop-blur-md">
            <button
              onClick={() => {
                setActiveMovieTab("nowPlaying");
                setViewMore(false);
              }}
              className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeMovieTab === "nowPlaying"
                  ? "text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {activeMovieTab === "nowPlaying" && (
                <motion.div
                  layoutId="tabBg"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-300" /> Đang Chiếu
              </span>
            </button>

            <button
              onClick={() => {
                setActiveMovieTab("upcomingMovies");
                setViewMore(false);
              }}
              className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeMovieTab === "upcomingMovies"
                  ? "text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {activeMovieTab === "upcomingMovies" && (
                <motion.div
                  layoutId="tabBg"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-300" /> Sắp Chiếu
              </span>
            </button>
          </div>
        </div>

        <MovieList
          data={filteredMovies}
          loading={loadingMovie}
          error={errorMovie}
        />

        {!viewMore && filteredMovies.length >= 10 && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setViewMore(true)}
              className="px-8 py-3 bg-slate-900 border border-slate-700/80 hover:border-cyan-500 text-slate-200 hover:text-white font-bold text-xs sm:text-sm rounded-2xl flex items-center gap-2 shadow-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <span>Xem Thêm Tất Cả Phim</span>
              <ChevronDown className="w-4 h-4 text-cyan-400 animate-bounce" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
