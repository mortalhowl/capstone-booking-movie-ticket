import { Film, MapPin, Phone, Mail, Ticket, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useSystemCinemas } from "@/features/cinema";

export default function Footer() {
  const { systemCinemas, loading } = useSystemCinemas();

  const partnerList =
    Array.isArray(systemCinemas) && systemCinemas.length > 0
      ? systemCinemas
      : [];

  return (
    <footer className="bg-[#060911] text-slate-400 pt-16 pb-12 border-t border-slate-800/80 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-cyan-500/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <Link
              to="/"
              className="flex items-center gap-3 text-cyan-400 hover:text-cyan-300 transition-colors group"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                <div className="w-full h-full bg-[#090d16] rounded-[14px] flex items-center justify-center">
                  <Film className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-400 bg-clip-text text-transparent">
                CYBER<span className="text-cyan-400">CINEMA</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Nền tảng đặt vé xem phim điện ảnh trực tuyến chuẩn Cyberpunk hàng đầu Việt Nam. Mang tới cho khán giả trải nghiệm mua vé nhanh chóng, tiện lợi với tất cả cụm rạp nổi tiếng toàn quốc.
            </p>
            <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold pt-1">
              <Sparkles className="w-4 h-4" /> Trải nghiệm rạp chiếu 4K Ultra HD
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider flex items-center gap-2">
              Đối Tác Rạp Phim
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {loading && partnerList.length === 0
                ? Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-full aspect-square bg-slate-900 border border-slate-800 rounded-2xl animate-pulse"
                    />
                  ))
                : partnerList.map((partner) => (
                    <div
                      key={partner.maHeThongRap || partner.biDanh}
                      title={partner.tenHeThongRap}
                      className="w-full aspect-square bg-slate-900/90 border border-slate-800/80 rounded-2xl flex items-center justify-center p-2.5 hover:border-cyan-500/50 hover:bg-slate-850 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all cursor-pointer group"
                    >
                      {partner.logo ? (
                        <img
                          src={partner.logo}
                          alt={partner.tenHeThongRap}
                          className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                        />
                      ) : (
                        <Ticket className="w-6 h-6 text-slate-500 group-hover:text-cyan-400" />
                      )}
                    </div>
                  ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
              Chính Sách & Điều Khoản
            </h3>
            <ul className="space-y-3 text-xs font-medium text-slate-400">
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  Điều khoản sử dụng dịch vụ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  Chính sách bảo mật thông tin
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  Chính sách hoàn tiền & đổi vé
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  Quy chế hoạt động phòng vé
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
              Liên Hệ & Hỗ Trợ
            </h3>
            <ul className="space-y-3.5 text-xs font-medium text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>112 Cao Thắng, Phường 4, Quận 3, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-slate-200 font-bold">1900 1234 (24/7)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>support@cybermovie.vn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CyberMovie. Bản quyền thuộc về CyberSoft Academy.</p>
          <div className="flex gap-6 text-slate-400">
            <span className="hover:text-cyan-400 cursor-pointer">Facebook</span>
            <span className="hover:text-cyan-400 cursor-pointer">Youtube</span>
            <span className="hover:text-cyan-400 cursor-pointer">Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
