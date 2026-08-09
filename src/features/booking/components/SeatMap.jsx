import { Monitor, ZoomIn, ZoomOut, RefreshCw } from "lucide-react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import SeatLegend from "./SeatLegend";
import Seat from "./Seat";

export default function SeatMap({ danhSachGhe, onToggleSeat, selectedSeats }) {
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
  const ITEMS_PER_ROW = 16;

  return (
    <div className="flex-1 bg-slate-900/80 p-4 sm:p-6 rounded-3xl shadow-2xl border border-slate-800 flex flex-col justify-between backdrop-blur-xl">
      <div className="relative w-full max-w-full overflow-hidden bg-slate-950/90 rounded-2xl border border-slate-800/80">
        <TransformWrapper
          initialScale={1}
          minScale={0.5}
          maxScale={3}
          centerOnInit={true}
          wheel={{ step: 0.1 }}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <div className="absolute top-4 right-4 z-10 flex gap-1.5 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-1.5 rounded-xl shadow-lg">
                <button
                  onClick={() => zoomIn()}
                  type="button"
                  className="p-2 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 rounded-lg transition-colors cursor-pointer"
                  title="Phóng to"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => zoomOut()}
                  type="button"
                  className="p-2 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 rounded-lg transition-colors cursor-pointer"
                  title="Thu nhỏ"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={() => resetTransform()}
                  type="button"
                  className="p-2 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 rounded-lg transition-colors cursor-pointer"
                  title="Đặt lại"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              <TransformComponent
                wrapperStyle={{ width: "100%", minHeight: "420px" }}
                contentStyle={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <div className="flex flex-col items-center py-8 px-4">
                  <div className="mb-14 flex flex-col items-center w-full">
                    <div className="w-3/4 max-w-lg h-3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full shadow-[0_15px_35px_rgba(6,182,212,0.5)] mb-4 border-b border-cyan-300" />
                    <span className="text-cyan-400 font-bold tracking-[0.25em] text-xs flex items-center gap-2 uppercase">
                      <Monitor className="w-4 h-4" /> Màn Hình Rạp Chiếu 4K
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-2 sm:gap-2.5 select-none">
                    {rows.map((rowLabel, rowIndex) => {
                      const startIndex = rowIndex * ITEMS_PER_ROW;
                      const rowSeats = danhSachGhe.slice(
                        startIndex,
                        startIndex + ITEMS_PER_ROW
                      );

                      return (
                        <div
                          key={rowLabel}
                          className="flex items-center gap-2 sm:gap-3"
                        >
                          <div className="w-6 font-bold text-slate-500 text-center select-none text-xs">
                            {rowLabel}
                          </div>

                          <div className="flex gap-1.5 sm:gap-2">
                            {rowSeats.map((ghe, idx) => (
                              <Seat
                                key={ghe.maGhe}
                                selectedSeats={selectedSeats}
                                ghe={ghe}
                                idx={idx}
                                onToggleSeat={onToggleSeat}
                              />
                            ))}
                          </div>

                          <div className="w-6 font-bold text-slate-500 text-center select-none text-xs">
                            {rowLabel}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </TransformComponent>
            </>
          )}
        </TransformWrapper>
      </div>

      <div className="mt-4">
        <SeatLegend />
      </div>
    </div>
  );
}
