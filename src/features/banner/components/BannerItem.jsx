import { useState } from "react";
import { Play, Ticket } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function BannerItem({ banner, index }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-3xl border border-slate-800/80 shadow-2xl bg-slate-900 group">
      {!isLoaded && (
        <div className="absolute inset-0 bg-slate-900 animate-pulse flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
        </div>
      )}

      <img
        src={banner.hinhAnh}
        alt={`Banner-${index + 1}`}
        onLoad={() => setIsLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/40 to-transparent opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090d16]/80 via-transparent to-transparent" />
    </div>
  );
}
