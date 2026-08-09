import { X } from "lucide-react";

export default function Seat({ selectedSeats, ghe, idx, onToggleSeat }) {
  const isSelected = selectedSeats.find((s) => s.maGhe === ghe.maGhe);

  let seatClass =
    "bg-slate-800/90 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-cyan-500/50";

  if (ghe.loaiGhe === "Vip") {
    seatClass =
      "bg-amber-950/60 border-amber-500/60 text-amber-300 hover:bg-amber-900/80 hover:border-amber-400";
  }

  if (isSelected) {
    seatClass =
      "bg-cyan-500 border-cyan-300 text-slate-950 font-bold shadow-[0_0_15px_rgba(6,182,212,0.6)] transform scale-110 z-10";
  }

  if (ghe.daDat) {
    seatClass =
      "bg-slate-950/90 border-slate-900 text-slate-600 cursor-not-allowed opacity-50";
  }

  return (
    <button
      key={ghe.maGhe}
      onClick={() => onToggleSeat(ghe)}
      disabled={ghe.daDat}
      className={`w-7 h-7 sm:w-9 sm:h-9 rounded-t-lg rounded-b-sm border-b-2 transition-all duration-200 flex items-center justify-center text-[10px] sm:text-xs font-semibold cursor-pointer ${seatClass} ${
        idx === 1 || idx === 13 ? "mr-4 sm:mr-6" : ""
      }`}
      title={`${ghe.tenGhe} - ${ghe.giaVe ? ghe.giaVe.toLocaleString() : 0}đ`}
    >
      {ghe.daDat ? <X className="w-4 h-4 text-slate-600" /> : ghe.tenGhe}
    </button>
  );
}
