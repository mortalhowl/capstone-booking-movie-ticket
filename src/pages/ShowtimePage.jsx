import { useCinemaSystemSchedule, CinemaSystemSchedule } from "@/features/cinema";
import { Sparkles, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function ShowtimePage() {
  const { systemSchedule, loading, error } = useCinemaSystemSchedule();

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto relative bg-slate-900/80 border border-slate-800/80 rounded-3xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative z-10 space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" /> Hệ thống rạp toàn quốc
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
            Lịch Chiếu Phim Tổng Quát <Calendar className="w-8 h-8 text-cyan-400" />
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Tra cứu lịch chiếu tất cả các suất phim theo từng cụm rạp nổi tiếng (CGV, BHD Star, Lotte Cinema, Galaxy Cinema, CineStar, MegaGS). Dễ dàng chọn rạp gần bạn và đặt vé xem phim ngay.
          </p>
        </div>
      </motion.div>

      <CinemaSystemSchedule
        systemSchedule={systemSchedule}
        loading={loading}
        error={error}
      />
    </div>
  );
}
