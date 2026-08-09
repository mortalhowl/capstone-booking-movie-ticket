import ShowtimesList from "./ShowtimesList";
import { MapPin, Film } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function CinemaBranchList({
  filteredCumRap,
  currentSystemData,
}) {
  return (
    <>
      {filteredCumRap.length === 0 ? (
        <div className="text-center py-12 text-slate-400 text-sm font-medium">
          Hiện tại hệ thống rạp này chưa có suất chiếu trong ngày đã chọn.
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
              <div className="flex gap-4 items-start pb-2 border-b border-slate-800/60">
                {currentSystemData?.logo && (
                  <img
                    src={currentSystemData.logo}
                    alt="Logo"
                    className="w-10 h-10 rounded-xl object-contain bg-slate-950 p-1 border border-slate-800 shrink-0"
                  />
                )}
                <div>
                  <h3 className="font-bold text-white text-base sm:text-lg">
                    {cumRap.tenCumRap}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{cumRap.diaChi}</span>
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {cumRap.danhSachPhim?.map((phim) => (
                  <div
                    key={phim.maPhim}
                    className="bg-slate-950/80 p-4 rounded-xl border border-slate-800/80 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/movie/${phim.maPhim}`}
                        className="font-bold text-slate-100 text-sm sm:text-base hover:text-cyan-400 transition-colors flex items-center gap-2"
                      >
                        <Film className="w-4 h-4 text-cyan-400" />
                        <span>{phim.tenPhim}</span>
                      </Link>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400">
                        2D/3D
                      </span>
                    </div>

                    <ShowtimesList phim={phim} />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </>
  );
}
