import { Link } from "react-router-dom";
import { Star, Play, Ticket, Flame } from "lucide-react";
import { useState } from "react";
import VideoModal from "@/components/common/Modal/VideoModal";
import { motion } from "framer-motion";

export default function MovieCard({ movie }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col bg-slate-900/80 rounded-2xl overflow-hidden border border-slate-800/90 hover:border-cyan-500/60 shadow-xl hover:shadow-[0_0_25px_rgba(6,182,212,0.25)] transition-all duration-300 group"
    >
      <div className="relative w-full aspect-[2/3] overflow-hidden bg-slate-950">
        {!isLoaded && (
          <div className="absolute inset-0 bg-slate-900 animate-pulse flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
          </div>
        )}
        <Link to={`/movie/${movie.maPhim}`} className="block w-full h-full">
          <img
            src={movie.hinhAnh}
            alt={movie.tenPhim}
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-500 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 gap-3 z-10 pointer-events-none group-hover:pointer-events-auto">
          <Link
            to={`/movie/${movie.maPhim}`}
            className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/30 flex items-center justify-center gap-2 transition-all hover:scale-105 pointer-events-auto"
          >
            <Ticket className="w-4 h-4" /> Đặt Vé Ngay
          </Link>
          {movie.trailer && (
            <button
              onClick={() => setIsOpen(true)}
              className="w-full py-2.5 bg-slate-900/90 border border-slate-700 hover:border-cyan-400 text-slate-200 hover:text-white font-medium text-xs rounded-xl flex items-center justify-center gap-2 transition-all pointer-events-auto cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> Trailer
            </button>
          )}
        </div>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20 pointer-events-none">
          {movie.hot && (
            <span className="bg-gradient-to-r from-rose-600 to-red-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1">
              <Flame className="w-3 h-3 fill-white" /> HOT
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-lg px-2.5 py-1 flex items-center gap-1 text-white text-xs font-bold z-20 shadow-md pointer-events-none">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>{movie.danhGia || 10}</span>
        </div>
      </div>

      <div className="p-4 flex flex-col justify-between grow space-y-2">
        <Link to={`/movie/${movie.maPhim}`}>
          <h3 className="font-bold text-slate-100 text-sm sm:text-base line-clamp-2 group-hover:text-cyan-400 transition-colors">
            {movie.tenPhim}
          </h3>
        </Link>
        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold text-[10px] border border-slate-700">
            2D / 3D
          </span>
          <span className="text-[11px] text-slate-500 font-medium">CyberSoft</span>
        </div>
      </div>

      <VideoModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        videoUrl={movie.trailer}
      />
    </motion.div>
  );
}
