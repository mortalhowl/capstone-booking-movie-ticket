import { X } from "lucide-react";

export default function SeatLegend() {
  return (
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8 pt-6 border-t border-slate-800 text-xs sm:text-sm font-medium text-slate-400">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-t-md rounded-b-sm bg-slate-800 border border-slate-700"></div>{" "}
        <span>Ghế thường</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-t-md rounded-b-sm bg-amber-950/80 border border-amber-500/80"></div>{" "}
        <span className="text-amber-300">Ghế VIP</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-t-md rounded-b-sm bg-cyan-500 border border-cyan-300 shadow-[0_0_8px_#22d3ee]"></div>{" "}
        <span className="text-cyan-400 font-bold">Đang chọn</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-t-md rounded-b-sm bg-slate-950 border border-slate-900 flex items-center justify-center text-slate-600 opacity-60">
          <X className="w-3.5 h-3.5" />
        </div>
        <span>Đã đặt</span>
      </div>
    </div>
  );
}
