import { Film, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export default function EmptyState({
  message = "Không tìm thấy dữ liệu",
  icon,
  className = "",
  onRetry,
  retryLabel = "Thử lại",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`flex flex-col items-center justify-center p-12 w-full bg-slate-900/60 border border-slate-800/80 rounded-3xl backdrop-blur-xl shadow-2xl my-6 text-center ${className}`}
    >
      <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
        {icon || <Film className="w-10 h-10 stroke-[1.5]" />}
      </div>
      <h3 className="text-slate-200 font-semibold text-lg max-w-md mb-2">
        {message}
      </h3>
      <p className="text-slate-400 text-sm max-w-sm mb-6">
        Vui lòng kiểm tra lại kết nối mạng hoặc tìm kiếm với từ khóa khác.
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm rounded-xl shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95"
        >
          {retryLabel}
        </button>
      )}
    </motion.div>
  );
}
