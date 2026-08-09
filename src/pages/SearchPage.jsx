import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { searchMovies } from "@/features/movie/movieSlice";
import MovieCard from "@/features/movie/components/MovieCard";
import { MovieListSkeleton } from "@/components/common/Loading/Skeletons";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import { Search, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get("q") || "";
  const [searchTerm, setSearchTerm] = useState(queryParam);

  const dispatch = useDispatch();
  const { searchResults, searchLoading, searchError } = useSelector(
    (state) => state.movies
  );

  useEffect(() => {
    if (queryParam.trim()) {
      dispatch(searchMovies({ tenPhim: queryParam.trim() }));
    } else {
      dispatch(searchMovies({}));
    }
  }, [queryParam, dispatch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm.trim() });
    } else {
      setSearchParams({});
    }
  };

  const moviesList = Array.isArray(searchResults) ? searchResults : [];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-slate-900/80 border border-slate-800/80 rounded-3xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Kết quả tìm kiếm
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {queryParam ? (
                <span>
                  Từ khóa: <span className="text-cyan-400">"{queryParam}"</span>
                </span>
              ) : (
                "Tìm kiếm tất cả phim"
              )}
            </h1>
            <p className="text-slate-400 text-sm">
              Khám phá hàng ngàn bom tấn điện ảnh chiếu rạp mới nhất tại CyberMovie.
            </p>

            <form onSubmit={handleSearchSubmit} className="pt-2 flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Nhập tên phim bạn muốn tìm..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-950/80 border border-slate-700/60 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm transition-all"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm rounded-2xl shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
              >
                Tìm Phim
              </button>
            </form>
          </div>
        </motion.div>

        <section>
          {searchLoading ? (
            <MovieListSkeleton count={10} />
          ) : searchError ? (
            <EmptyState
              message={typeof searchError === "string" ? searchError : "Không thể kết nối máy chủ"}
              onRetry={() => dispatch(searchMovies({ tenPhim: queryParam.trim() }))}
            />
          ) : moviesList.length === 0 ? (
            <EmptyState
              message={`Không tìm thấy phim nào khớp với từ khóa "${queryParam}"`}
            />
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <p className="text-slate-400 text-sm font-medium">
                  Tìm thấy <span className="text-cyan-400 font-bold">{moviesList.length}</span> phim phù hợp
                </p>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
              >
                {moviesList.map((movie) => (
                  <MovieCard key={movie.maPhim} movie={movie} />
                ))}
              </motion.div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
