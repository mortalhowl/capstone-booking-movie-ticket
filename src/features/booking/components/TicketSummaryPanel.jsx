import { Info, Ticket, Sparkles, Loader2 } from "lucide-react";

export default function TicketSummaryPanel({
  movieInfo,
  selectedSeats,
  onTotalPrice,
  onBookTicket,
  loadingBooking,
}) {
  return (
    <div className="w-full lg:w-80 shrink-0">
      <div className="bg-slate-900/90 rounded-3xl shadow-2xl border border-slate-800 sticky top-24 overflow-hidden flex flex-col backdrop-blur-xl">
        <div className="p-5 flex gap-4 border-b border-slate-800 bg-slate-950/60">
          <img
            src={movieInfo.hinhAnh}
            alt={movieInfo.tenPhim}
            className="w-20 h-28 object-cover rounded-2xl shadow-md border border-slate-800 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <span className="inline-block px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold mb-1 border border-cyan-500/30">
              VÉ ĐIỆN TỬ
            </span>
            <h3 className="font-bold text-base text-white leading-tight mb-1 truncate">
              {movieInfo.tenPhim}
            </h3>
            <p className="text-xs text-slate-300 font-semibold truncate">
              {movieInfo.tenCumRap}
            </p>
            <p className="text-[11px] text-slate-400 mt-1 truncate">
              {movieInfo.ngayChieu} • {movieInfo.gioChieu}
            </p>
            <p className="text-[11px] text-cyan-400 font-medium truncate">
              {movieInfo.tenRap}
            </p>
          </div>
        </div>

        <div className="p-5 flex-1 min-h-[140px] max-h-48 overflow-y-auto custom-scrollbar">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Ghế đang chọn:
            </span>
            <span className="text-xs font-extrabold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
              {selectedSeats.length} ghế
            </span>
          </div>

          {selectedSeats.length === 0 ? (
            <p className="text-xs text-slate-500 italic py-2">
              Vui lòng nhấp chọn ghế trên sơ đồ rạp.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {selectedSeats.map((ghe) => (
                <span
                  key={ghe.maGhe}
                  className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 rounded-xl text-xs font-bold border border-cyan-500/40 shadow-sm"
                >
                  {ghe.tenGhe}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-slate-950/80 border-t border-b border-slate-800/80 flex items-center gap-2 text-xs text-slate-400">
          <Info className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>Vé đã thanh toán sẽ được lưu tự động vào tài khoản.</span>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              TỔNG TIỀN:
            </span>
            <span className="text-2xl font-extrabold text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.4)]">
              {onTotalPrice ? onTotalPrice.toLocaleString() : 0} ₫
            </span>
          </div>

          <button
            onClick={onBookTicket}
            disabled={selectedSeats.length === 0 || loadingBooking}
            className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-600 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:shadow-none"
          >
            {loadingBooking ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Đang xử lý...
              </>
            ) : (
              <>
                <Ticket className="w-5 h-5" /> ĐẶT VÉ NGAY
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
