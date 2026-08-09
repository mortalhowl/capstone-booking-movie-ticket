import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { SeatMap } from "@/features/booking";
import { useTicketRoom, useBookingTicket } from "@/features/booking";
import { SeatMapSkeleton } from "@/components/common/Loading/Skeletons";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import TicketSummaryPanel from "@/features/booking/components/TicketSummaryPanel";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

export default function TicketRoomPage() {
  const { maLichChieu } = useParams();
  const { data, loading, error, refetch } = useTicketRoom();
  const { handleBooking, loading: loadingBooking } = useBookingTicket();
  const navigate = useNavigate();

  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleToggleSeat = (ghe) => {
    if (ghe.daDat) return;

    setSelectedSeats((prev) => {
      const isSelected = prev.find((item) => item.maGhe === ghe.maGhe);
      if (isSelected) {
        return prev.filter((item) => item.maGhe !== ghe.maGhe);
      } else {
        return [
          ...prev,
          {
            tenGhe: ghe.tenGhe,
            maGhe: ghe.maGhe,
            giaVe: ghe.giaVe,
          },
        ];
      }
    });
  };

  const handleBookTicket = async () => {
    if (selectedSeats.length === 0) {
      toast.error("Vui lòng chọn ít nhất 1 ghế!");
      return;
    }
    try {
      await handleBooking({
        maLichChieu: maLichChieu,
        danhSachVe: selectedSeats.map((item) => ({
          maGhe: item.maGhe,
          giaVe: item.giaVe,
        })),

      });
      if (refetch) refetch();
      setSelectedSeats([]);
    } catch (err) {
      console.error(err);
    }
  };

  const totalPrice = selectedSeats.reduce((sum, ghe) => sum + (ghe.giaVe || 0), 0);

  if (loading) return <SeatMapSkeleton />;

  if (error)
    return (
      <EmptyState
        message={typeof error === "string" ? error : "Lỗi tải dữ liệu phòng vé"}
      />
    );

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 pb-24 pt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 text-xs font-semibold mb-6 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Quay Lại Trang Phim
        </button>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row gap-6 items-start w-full min-w-0"
        >
          <div className="flex-1 w-full min-w-0">
            <SeatMap
              danhSachGhe={data?.danhSachGhe || []}
              onToggleSeat={handleToggleSeat}
              selectedSeats={selectedSeats}
            />
          </div>
          <TicketSummaryPanel
            movieInfo={data?.thongTinPhim || {}}
            selectedSeats={selectedSeats}
            onTotalPrice={totalPrice}
            onBookTicket={handleBookTicket}
            loadingBooking={loadingBooking}
          />
        </motion.div>
      </div>
    </div>
  );
}
