export default function SystemSidebar({
  systemSchedule,
  onSelectSystem,
  activeSystem,
}) {
  return (
    <div className="w-full md:w-28 lg:w-36 flex md:flex-col overflow-x-auto no-scrollbar border-b md:border-b-0 md:border-r border-slate-800 bg-slate-950/80 p-2 gap-2 shrink-0">
      {systemSchedule.map((system) => {
        const isActive = activeSystem === system.maHeThongRap;
        return (
          <button
            key={system.maHeThongRap}
            onClick={() => onSelectSystem(system.maHeThongRap)}
            className={`p-3.5 flex justify-center items-center shrink-0 rounded-2xl transition-all cursor-pointer relative ${
              isActive
                ? "bg-slate-900 border border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.25)] opacity-100"
                : "opacity-60 hover:opacity-100 hover:bg-slate-900/50 border border-transparent"
            }`}
          >
            <img
              src={system.logo}
              alt={system.tenHeThongRap}
              className="w-10 h-10 lg:w-12 lg:h-12 object-contain filter drop-shadow"
            />
            {isActive && (
              <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-cyan-400 rounded-l-full shadow-[0_0_8px_#22d3ee]" />
            )}
          </button>
        );
      })}
    </div>
  );
}
