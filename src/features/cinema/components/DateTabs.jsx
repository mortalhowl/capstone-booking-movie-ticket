import { motion } from "framer-motion";

export default function DateTabs({ dateTabs, selectedDate, onSelectDate }) {
  const activeDate = selectedDate || dateTabs[0]?.id;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-t-3xl p-3 backdrop-blur-md shadow-xl overflow-hidden">
      <div className="flex overflow-x-auto no-scrollbar gap-2 sm:gap-3">
        {dateTabs.map((tab) => {
          const isActive = activeDate === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectDate(tab.id)}
              className={`relative flex flex-col items-center justify-center min-w-[85px] sm:min-w-[100px] p-3 rounded-2xl transition-all cursor-pointer ${
                isActive
                  ? "text-white font-bold"
                  : "text-slate-400 hover:text-slate-200 bg-slate-950/60 border border-slate-800/80 hover:border-slate-700"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="dateTabBg"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl shadow-lg shadow-cyan-500/25"
                />
              )}
              <span
                className={`relative z-10 text-xs font-semibold uppercase tracking-wider mb-1 ${
                  isActive ? "text-cyan-100" : "text-slate-500"
                }`}
              >
                {tab.dayName}
              </span>
              <span className="relative z-10 text-base sm:text-lg font-extrabold tracking-tight">
                {tab.dateStr}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
