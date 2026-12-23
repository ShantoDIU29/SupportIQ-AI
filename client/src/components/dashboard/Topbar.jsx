
import {
  Search,
  Bell,
  ChevronDown,
  Sparkles,
  Command,
} from "lucide-react";

function Topbar({ activePage = "Overview" }) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-xl lg:px-8">
      {/* Page Heading */}
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>Workspace</span>
          <span>/</span>
          <span className="font-semibold text-indigo-600">
            {activePage}
          </span>
        </div>

        <h1 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
          {activePage}
        </h1>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 transition focus-within:border-indigo-300 focus-within:bg-white sm:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-36 bg-transparent text-xs outline-none placeholder:text-slate-400 lg:w-48"
          />
          <span className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-1.5 py-1 text-[10px] font-semibold text-slate-400">
            <Command size={10} /> K
          </span>
        </div>

        {/* AI Status */}
        <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 md:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
          <span className="text-[11px] font-bold text-emerald-700">
            AI Online
          </span>
          <Sparkles size={13} className="text-emerald-600" />
        </div>

        {/* Notification */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
        </button>

        {/* Profile */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold text-white">
            SR
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-bold text-slate-800">
              Admin User
            </p>
            <p className="text-[10px] text-slate-400">
              Administrator
            </p>
          </div>

          <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}

export default Topbar;

