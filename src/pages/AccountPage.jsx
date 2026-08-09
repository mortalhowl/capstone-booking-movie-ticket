import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { User, Ticket, Loader2, Sparkles } from "lucide-react";
import { useAuth, ProfileForm, BookingHistory } from "@/features/auth";
import { motion } from "framer-motion";

export default function AccountPage() {
  const location = useLocation();
  const {
    userInfo,
    data,
    loading,
    isAuthenticated,
    handleGetProfile,
  } = useAuth();

  const [activeTab, setActiveTab] = useState(() => {
    if (location.pathname.includes("booking-history")) {
      return "history";
    }
    return "profile";
  });

  useEffect(() => {
    if (location.pathname.includes("booking-history")) {
      setActiveTab("history");
    } else if (location.pathname.includes("user-info")) {
      setActiveTab("profile");
    }
  }, [location.pathname]);

  useEffect(() => {
    if (isAuthenticated) {
      handleGetProfile();
    }
  }, [isAuthenticated]);

  const currentUser = userInfo || data;

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-gradient-to-r from-cyan-600/30 via-blue-600/30 to-indigo-600/30 border border-cyan-500/30 text-white rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[100px] pointer-events-none rounded-full" />
          <div className="flex items-center gap-5 relative z-10">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-cyan-500 to-blue-600 text-white font-extrabold text-3xl sm:text-4xl rounded-2xl flex items-center justify-center border border-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.4)] shrink-0">
              {currentUser?.hoTen
                ? currentUser.hoTen.charAt(0).toUpperCase()
                : "U"}
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold mb-1 border border-cyan-500/40">
                <Sparkles className="w-3.5 h-3.5" /> Thành viên CyberMovie
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Xin chào, {currentUser?.hoTen || "Bạn"}!
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Tài khoản: <span className="text-cyan-400 font-medium">{currentUser?.taiKhoan || ""}</span> | Email:{" "}
                <span className="text-cyan-400 font-medium">{currentUser?.email || ""}</span>
              </p>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-3 sticky top-24 backdrop-blur-xl shadow-xl">
              <div className="flex flex-row md:flex-col overflow-x-auto no-scrollbar gap-2">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all text-xs sm:text-sm whitespace-nowrap cursor-pointer ${
                    activeTab === "profile"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                  }`}
                >
                  <User className="w-4 h-4" /> Thông tin tài khoản
                </button>
                <button
                  onClick={() => setActiveTab("history")}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all text-xs sm:text-sm whitespace-nowrap cursor-pointer ${
                    activeTab === "history"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                  }`}
                >
                  <Ticket className="w-4 h-4" /> Lịch sử đặt vé
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            {loading && !userInfo ? (
              <div className="bg-slate-900/80 p-12 rounded-3xl border border-slate-800 shadow-2xl flex flex-col items-center justify-center min-h-[300px]">
                <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mb-3" />
                <p className="text-slate-400 text-sm font-medium">
                  Đang đồng bộ thông tin tài khoản...
                </p>
              </div>
            ) : activeTab === "profile" ? (
              <ProfileForm
                key={currentUser?.taiKhoan || "profile"}
                userInfo={currentUser}
              />
            ) : (
              <BookingHistory thongTinDatVe={userInfo?.thongTinDatVe || []} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
