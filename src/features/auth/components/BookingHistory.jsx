import { useMemo } from "react";
import { Clock, MapPin, Ticket, Calendar, DollarSign, Sparkles } from "lucide-react";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import { formatDate } from "@/utils/formatDate";
import { motion } from "framer-motion";

const formatCurrency = (amount) => {
  if (typeof amount !== "number") return amount;
  return amount.toLocaleString("vi-VN") + " VNĐ";
};

export default function BookingHistory({ thongTinDatVe = [] }) {
  const sortedTickets = useMemo(() => {
    if (!Array.isArray(thongTinDatVe)) return [];
    return [...thongTinDatVe].sort((a, b) => {
      const dateA = a.ngayDat ? new Date(a.ngayDat).getTime() : 0;
      const dateB = b.ngayDat ? new Date(b.ngayDat).getTime() : 0;
      if (dateB !== dateA) {
        return dateB - dateA;
      }
      return (b.maVe || 0) - (a.maVe || 0);
    });
  }, [thongTinDatVe]);

  if (!sortedTickets || sortedTickets.length === 0) {
    return (
      <EmptyState
        message="Bạn chưa có lịch sử đặt vé nào."
        icon={<Ticket className="w-12 h-12 text-slate-500" />}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
          Lịch Sử Đặt Vé <span className="text-cyan-400">({sortedTickets.length})</span>
        </h2>
      </div>

      <div className="space-y-4">
        {sortedTickets.map((ticket, index) => {
          const danhSachGhe = ticket.danhSachGhe || [];
          const rapInfo = danhSachGhe[0] || {};
          const tenHeThong = rapInfo.tenHeThongRap || rapInfo.tenHethongRap || "";
          const tenCumRap = rapInfo.tenCumRap || "";
          const dsGheStr = danhSachGhe.map((g) => g.tenGhe).join(", ");

          return (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={ticket.maVe || index}
              className="bg-slate-900/80 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col sm:flex-row hover:border-slate-700 transition-all backdrop-blur-xl"
            >
              <div className="w-full sm:w-36 md:w-44 h-48 sm:h-auto shrink-0 bg-slate-950 relative overflow-hidden">
                <img
                  src={ticket.hinhAnh}
                  alt={ticket.tenPhim}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-extrabold text-white line-clamp-2">
                      {ticket.tenPhim?.trim()}
                    </h3>
                    <span className="shrink-0 text-[11px] px-3 py-1 bg-cyan-500/20 text-cyan-300 font-extrabold rounded-full border border-cyan-500/30">
                      #{ticket.maVe}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2">
                    {ticket.thoiLuongPhim && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" />
                        {ticket.thoiLuongPhim} phút
                      </span>
                    )}
                    {ticket.giaVe != null && (
                      <span className="flex items-center gap-1 font-bold text-emerald-400">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                        {formatCurrency(ticket.giaVe)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2 bg-slate-950/70 p-3.5 rounded-2xl border border-slate-800 text-xs">
                  {(tenHeThong || tenCumRap) && (
                    <p className="font-medium text-slate-300 flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>
                        {tenHeThong && (
                          <strong className="text-cyan-300">
                            {tenHeThong} -{" "}
                          </strong>
                        )}
                        {tenCumRap}
                      </span>
                    </p>
                  )}
                  {dsGheStr && (
                    <p className="font-medium text-slate-300 flex items-start gap-2">
                      <Ticket className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        Ghế đã đặt:{" "}
                        <strong className="text-emerald-400 font-bold">
                          {dsGheStr}
                        </strong>
                      </span>
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-800/60">
                  <span className="flex items-center gap-1 text-cyan-400/80 font-medium">
                    <Sparkles className="w-3 h-3" /> Vé Đã Chọn Ghế Thành Công
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Ngày đặt: {formatDate(ticket.ngayDat, "datetimeShort")}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
