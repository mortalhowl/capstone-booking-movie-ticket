import dayjs from "dayjs";
import { useState, useMemo, useRef } from "react";
import { CinemaScheduleSkeleton } from "@/components/common/Loading/Skeletons";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import { scrollToTop } from "@/utils/scrollToTop";
import DateTabs from "./DateTabs";
import SystemSidebar from "./SystemSidebar";
import CinemaBranchList from "./CinemaBranchList";
import { Film, Calendar } from "lucide-react";

export default function CinemaSystemSchedule({
  systemSchedule,
  loading,
  error,
}) {
  const [selectedSystem, setSelectedSystem] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const rightColumnRef = useRef(null);

  const dateTabs = useMemo(() => {
    const tabs = [];
    const today = dayjs("2026-07-08");
    const days = ["CN", "Th 2", "Th 3", "Th 4", "Th 5", "Th 6", "Th 7"];

    for (let i = 0; i < 7; i++) {
      const d = today.add(i, "day");
      tabs.push({
        id: d.format("YYYY-MM-DD"),
        dayName: i === 0 ? "Hôm nay" : days[d.day()],
        dateStr: d.format("DD/MM"),
      });
    }
    return tabs;
  }, []);

  const activeSystem =
    selectedSystem ||
    (systemSchedule && systemSchedule.length > 0
      ? systemSchedule[0].maHeThongRap
      : null);

  const currentSystemData = systemSchedule?.find(
    (system) => system.maHeThongRap === activeSystem
  );

  const danhSachCumRap = currentSystemData?.lstCumRap || [];

  const activeDate = selectedDate || dateTabs[0].id;

  const handleSelectSystem = (maHeThongRap) => {
    setSelectedSystem(maHeThongRap);
    setSelectedDate(null);
    scrollToTop(rightColumnRef.current);
  };

  const handleSelectDate = (date) => {
    setSelectedDate(date);
    scrollToTop(rightColumnRef.current);
  };

  const filteredCumRap = danhSachCumRap
    .map((cumRap) => ({
      ...cumRap,
      danhSachPhim: cumRap.danhSachPhim
        ?.map((phim) => ({
          ...phim,
          lstLichChieuTheoPhim: phim.lstLichChieuTheoPhim?.filter((suat) => {
            if (!activeDate) return true;
            return (
              suat.ngayChieuGioChieu &&
              suat.ngayChieuGioChieu.startsWith(activeDate)
            );
          }),
        }))
        .filter(
          (phim) =>
            phim.lstLichChieuTheoPhim && phim.lstLichChieuTheoPhim.length > 0
        ),
    }))
    .filter((cumRap) => cumRap.danhSachPhim && cumRap.danhSachPhim.length > 0);

  if (loading) return <CinemaScheduleSkeleton />;

  if (error)
    return (
      <EmptyState
        message={typeof error === "string" ? error : "Lỗi tải lịch chiếu hệ thống rạp"}
      />
    );

  if (!systemSchedule || systemSchedule.length === 0)
    return (
      <EmptyState
        message="Chưa có dữ liệu hệ thống rạp"
        icon={<Calendar className="w-12 h-12 text-slate-500" />}
      />
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex items-center justify-center gap-3 text-center mb-6">
        <Film className="w-6 h-6 text-cyan-400" />
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
          Lịch Chiếu Phim Theo Rạp
        </h2>
      </div>

      <div className="shadow-2xl">
        <DateTabs
          dateTabs={dateTabs}
          selectedDate={activeDate}
          onSelectDate={handleSelectDate}
        />

        <div className="flex flex-col md:flex-row border-x border-b border-slate-800 rounded-b-3xl overflow-hidden bg-slate-900/60 backdrop-blur-xl">
          <SystemSidebar
            systemSchedule={systemSchedule}
            onSelectSystem={handleSelectSystem}
            activeSystem={activeSystem}
          />

          <div
            ref={rightColumnRef}
            className="flex-1 max-h-[550px] overflow-y-auto p-4 sm:p-6 custom-scrollbar"
          >
            <CinemaBranchList
              filteredCumRap={filteredCumRap}
              currentSystemData={currentSystemData}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
