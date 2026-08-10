import { useState } from "react";
import { Play, Calendar, Clock, Film, Star, Ticket, Sparkles } from "lucide-react";
import VideoModal from "@/components/common/Modal/VideoModal";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import { MovieInfoSkeleton } from "@/components/common/Loading/Skeletons";
import { formatDate } from "@/utils/formatDate";
import { motion } from "framer-motion";

export default function MovieInfo({ movie, loading, error }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  if (loading) return <MovieInfoSkeleton />;

  if (error)
    return (
      <EmptyState
        message={typeof error === "string" ? error : "Lỗi tải thông tin phim"}
      />
    );

  if (!movie || Object.keys(movie).length === 0)
    return <EmptyState message="Không tìm thấy thông tin phim" />;

  return (
    <div className="relative bg-[#090d16] text-white py-12 lg:py-16 overflow-hidden border-b border-slate-800/80">
      <div
        className="absolute inset-0 opacity-25 bg-cover bg-center blur-3xl scale-110 pointer-events-none"
        style={{ backgroundImage: `url(${movie.hinhAnh})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/80 to-transparent" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-center md:items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-60 sm:w-72 md:w-80 shrink-0 relative group rounded-3xl overflow-hidden shadow-2xl border border-slate-700/80 bg-slate-900 shadow-cyan-500/10"
          >
            <div className="relative w-full aspect-[2/3] overflow-hidden">
              {!isLoaded && (
                <div className="absolute inset-0 bg-slate-900 animate-pulse flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
                </div>
              )}
              <img
                src={movie.hinhAnh}
                alt={movie.tenPhim}
                onLoad={() => setIsLoaded(true)}
                className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ${
                  isLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
            {movie.trailer && (
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm pointer-events-none group-hover:pointer-events-auto">
                <button
                  onClick={() => setIsVideoOpen(true)}
                  className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-xl shadow-cyan-500/40 hover:scale-110 active:scale-95 transition-transform pointer-events-auto cursor-pointer"
                >
                  <Play className="w-7 h-7 ml-1 fill-white" />
                </button>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 space-y-6 text-center md:text-left w-full"
          >
            <div>
              <div className="inline-flex items-center gap-2 mb-3 justify-center md:justify-start w-full">
                <span className="bg-rose-500/20 border border-rose-500/40 text-rose-400 text-xs font-extrabold px-3 py-1 rounded-full">
                  C18 - Khuyên dùng 18+
                </span>
                <span className="bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> 2D / 3D 4K
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
                {movie.tenPhim}
              </h1>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6 text-xs sm:text-sm font-medium text-slate-300">
              <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-1.5 rounded-xl border border-slate-800">
                <Calendar className="w-4 h-4 text-cyan-400" />{" "}
                <span>Khởi chiếu: {formatDate(movie.ngayKhoiChieu)}</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-1.5 rounded-xl border border-slate-800">
                <Clock className="w-4 h-4 text-emerald-400" /> 120 Phút
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-1.5 rounded-xl border border-slate-800">
                <Film className="w-4 h-4 text-purple-400" /> Hành Động, Kịch Tính
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-4 p-4 bg-slate-900/90 rounded-2xl border border-slate-800 w-fit mx-auto md:mx-0 shadow-lg">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xl font-bold">
                {movie.danhGia || 10}
              </div>
              <div className="flex flex-col text-xs text-slate-400 text-left">
                <div className="flex text-amber-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor((movie.danhGia || 10) / 2)
                          ? "fill-amber-400"
                          : "opacity-30"
                      }`}
                    />
                  ))}
                </div>
                <span>Đánh giá từ khán giả</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 max-w-3xl">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                Nội dung phim
              </h3>
              <p className="text-slate-300 leading-relaxed text-justify md:text-left text-xs sm:text-sm">
                {movie.moTa || "Chưa có mô tả nội dung cho bộ phim này."}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={movie.trailer}
      />
    </div>
  );
}
