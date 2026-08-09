import { HeroBannerSkeleton } from "@/components/common/Loading/Skeletons";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import BannerItem from "./BannerItem";

export default function HeroBanner({ data, loading, error }) {
  if (loading) return <HeroBannerSkeleton />;

  if (error)
    return (
      <EmptyState
        message={typeof error === "string" ? error : "Lỗi tải danh sách banner"}
      />
    );

  const banners = Array.isArray(data) ? data : [];

  if (banners.length === 0) return <EmptyState message="Chưa có banner phim" />;

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <Swiper
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        slidesPerView={1}
        spaceBetween={24}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        modules={[Navigation, Autoplay]}
        className="mySwiper !pb-2"
      >
        {banners.map((banner, index) => {
          return (
            <SwiperSlide
              key={`Banner-${index}`}
              className="w-full aspect-[16/9]"
            >
              <BannerItem banner={banner} index={index} />
            </SwiperSlide>
          );
        })}
      </Swiper>

      <button
        type="button"
        className="custom-prev absolute top-1/2 -translate-y-1/2 left-6 z-20 w-11 h-11 flex justify-center items-center rounded-2xl bg-slate-950/80 border border-slate-700/80 hover:border-cyan-500/80 text-white hover:text-cyan-400 backdrop-blur-md shadow-2xl transition-all cursor-pointer hover:scale-110 active:scale-95"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        className="custom-next absolute top-1/2 -translate-y-1/2 right-6 z-20 w-11 h-11 flex justify-center items-center rounded-2xl bg-slate-950/80 border border-slate-700/80 hover:border-cyan-500/80 text-white hover:text-cyan-400 backdrop-blur-md shadow-2xl transition-all cursor-pointer hover:scale-110 active:scale-95"
      >
        <ChevronRight size={22} />
      </button>
    </div>
  );
}
