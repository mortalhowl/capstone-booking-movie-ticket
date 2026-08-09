import { Clock } from "lucide-react";
import { formatDate } from "@/utils/formatDate";
import { Link } from "react-router-dom";

export default function ShowtimesList({ phim }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {phim.lstLichChieuTheoPhim?.map((suatChieu) => (
        <Link
          key={suatChieu.maLichChieu}
          to={`/booking/${suatChieu.maLichChieu}`}
          className="px-3.5 py-1.5 bg-slate-950 border border-emerald-500/40 hover:border-emerald-400 rounded-xl text-xs font-bold text-emerald-400 hover:text-white hover:bg-emerald-500/20 shadow-md shadow-emerald-500/10 transition-all flex items-center gap-1.5 hover:scale-105 active:scale-95"
        >
          <Clock className="w-3.5 h-3.5 text-emerald-400" />
          <span>{formatDate(suatChieu.ngayChieuGioChieu, "timeShort")}</span>
        </Link>
      ))}
    </div>
  );
}
