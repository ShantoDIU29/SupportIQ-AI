
import {
  MessageSquare,
  Bot,
  TrendingUp,
  Clock3,
  CheckCircle2,
} from "lucide-react";

const iconMap = {
  conversations: MessageSquare,
  resolved: Bot,
  rate: CheckCircle2,
  response: Clock3,
};

function StatCard({
  title,
  value,
  change,
  description,
  type,
  positive = true,
}) {
  const Icon = iconMap[type] || TrendingUp;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 sm:p-6">
      {/* Decorative Background */}
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-indigo-50 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              {title}
            </p>

            <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {value}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white">
            <Icon size={23} />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold ${
              positive
                ? "bg-emerald-50 text-emerald-600"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            <TrendingUp size={13} />
            {change}
          </span>

          <span className="text-xs text-slate-400">
            {description}
          </span>
        </div>
      </div>
    </article>
  );
}

export default StatCard;
