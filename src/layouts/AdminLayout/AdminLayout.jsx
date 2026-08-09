import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Film,
  Calendar,
  Users,
  LogOut,
  ShieldCheck,
  UserCheck,
  Menu,
  X,
} from "lucide-react";
import { logoutUser } from "@/features/auth/authSlice";

const NAV_ITEMS = [
  { to: "/admin/movies", icon: Film, label: "Quản Lý Phim" },
  { to: "/admin/users", icon: Users, label: "Quản Lý Người Dùng" },
  { to: "/admin/showtimes", icon: Calendar, label: "Quản Lý Lịch Chiếu" },
];

export default function AdminLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data } = useSelector((state) => state.auth);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const localUserStr = localStorage.getItem("USER_DATA");
  const currentUser = data || (localUserStr ? JSON.parse(localUserStr) : null);

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc chắn muốn đăng xuất tài khoản Quản trị?")) {
      dispatch(logoutUser());
      localStorage.removeItem("USER_ADMIN");
      localStorage.removeItem("USER_DATA");
      navigate("/admin/login");
    }
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">

      {/* ── OVERLAY (mobile) ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* ── SIDEBAR ── */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64
          bg-slate-900 border-r border-slate-800
          flex flex-col justify-between p-4
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:z-auto
        `}
      >
        <div>
          {/* Logo + close btn (mobile) */}
          <div className="flex items-center justify-between px-1 py-3 mb-6 border-b border-slate-800/80">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <Film className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-sm text-slate-100 tracking-wide uppercase">Admin Portal</h2>
                <p className="text-[10px] text-blue-400 font-mono">CyberSoft Movie</p>
              </div>
            </div>
            <button
              onClick={closeSidebar}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                  }`
                }
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Logout */}
        <div className="pt-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng Xuất</span>
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top Header */}
        <header className="h-14 lg:h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 lg:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center space-x-3">
            {/* Hamburger (mobile/tablet only) */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Bảng Điều Khiển Quản Trị Viên</span>
              <span className="sm:hidden">Admin Dashboard</span>
            </div>
          </div>

          {/* Right: User + Logout */}
          <div className="flex items-center space-x-2 lg:space-x-4">
            <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 px-2.5 lg:px-3.5 py-1.5 rounded-full">
              <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
                <UserCheck className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-slate-200 leading-tight">
                  {currentUser?.hoTen || currentUser?.taiKhoan || "Admin User"}
                </p>
                <p className="text-[10px] text-emerald-400 font-medium">Quản Trị Viên</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              title="Đăng xuất tài khoản"
              className="flex items-center space-x-1.5 bg-slate-950 hover:bg-rose-950/40 text-slate-300 hover:text-rose-400 border border-slate-800 hover:border-rose-500/40 px-2.5 lg:px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Đăng xuất</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-3 sm:p-4 lg:p-6 overflow-y-auto pb-20 lg:pb-6">
          <Outlet />
        </main>

        {/* ── BOTTOM NAV (mobile/tablet only) ── */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 flex items-stretch">
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center justify-center py-2.5 gap-1 text-[10px] font-semibold transition-all ${
                  isActive
                    ? "text-blue-400 border-t-2 border-blue-500"
                    : "text-slate-500 hover:text-slate-300 border-t-2 border-transparent"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="leading-tight text-center px-1 line-clamp-1">
                {label.replace("Quản Lý ", "")}
              </span>
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            className="flex-1 flex flex-col items-center justify-center py-2.5 gap-1 text-[10px] font-semibold text-rose-500 hover:text-rose-400 border-t-2 border-transparent transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Đăng xuất</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
