import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { scrollToTop } from "@/utils/scrollToTop";

export default function ClientLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop();
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-[#090d16] text-slate-100 font-sans selection:bg-cyan-500 selection:text-white">
      <Header />

      <main className="grow pt-20">
        <Outlet />
      </main>

      <Footer />
    </div>
  );

}
