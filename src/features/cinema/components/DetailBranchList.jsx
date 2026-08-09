import { Link } from "react-router-dom";
import { Clock, MapPin } from "lucide-react";
import { formatDate } from "@/utils/formatDate";
import { motion } from "framer-motion";

export default function DetailBranchList({
  filteredCumRap,
  currentSystemData,
}) {
  return (
    <>
      {filteredCumRap.length === 0 ? (
        <div className="text-center py-12 text-slate-400 text-sm font-medium">
          Hiện tại cụm rạp này chưa mở bán suất chiếu trong ngày đã chọn.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredCumRap.map((cumRap) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={cumRap.maCumRap}
              className="p-5 bg-slate-900/70 border border-slate-800/90 rounded-2xl space-y-4 hover:border-slate-700 transition-colors"
            >
              <div className="flex gap-4 items-start">
                <div>
                  <h3 className="font-bold text-white text-base sm:text-lg">
                    {cumRap.tenCumRap}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{cumRap.diaChi}</span>
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Suất chiếu khả dụng:
                </p>
                <div className="flex flex-wrap gap-3">
                  {cumRap.lichChieuPhim?.map((suat) => (
                    <Link
                      key={suat.maLichChieu}
                      to={`/booking/${suat.maLichChieu}`}
                      className="px-4 py-2 bg-slate-950 border border-emerald-500/40 hover:border-emerald-400 rounded-xl text-xs font-bold text-emerald-400 hover:text-white hover:bg-emerald-500/20 shadow-md shadow-emerald-500/10 transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
                    >
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{formatDate(suat.ngayChieuGioChieu, "timeShort")}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </>
  );
}
