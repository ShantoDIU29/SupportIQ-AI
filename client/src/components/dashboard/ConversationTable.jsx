
import {
  MessageCircle,
  ArrowUpRight,
  MoreHorizontal,
  Clock3,
} from "lucide-react";

const conversations = [
  {
    id: "#CON-1024",
    name: "Sarah Johnson",
    email: "sarah.johnson@gmail.com",
    initials: "SJ",
    message: "I want to know about my order delivery...",
    time: "2 min ago",
    status: "AI Resolved",
    color: "bg-violet-100 text-violet-700",
    statusColor: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "#CON-1023",
    name: "Michael Chen",
    email: "michael.chen@gmail.com",
    initials: "MC",
    message: "Can I change my shipping address?",
    time: "8 min ago",
    status: "Pending",
    color: "bg-blue-100 text-blue-700",
    statusColor: "bg-amber-50 text-amber-700",
  },
  {
    id: "#CON-1022",
    name: "Emily Davis",
    email: "emily.davis@gmail.com",
    initials: "ED",
    message: "I need help with my recent payment.",
    time: "15 min ago",
    status: "Human Support",
    color: "bg-pink-100 text-pink-700",
    statusColor: "bg-indigo-50 text-indigo-700",
  },
  {
    id: "#CON-1021",
    name: "James Wilson",
    email: "james.wilson@gmail.com",
    initials: "JW",
    message: "Thank you! That solved my problem.",
    time: "32 min ago",
    status: "AI Resolved",
    color: "bg-amber-100 text-amber-700",
    statusColor: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "#CON-1020",
    name: "Olivia Martin",
    email: "olivia.martin@gmail.com",
    initials: "OM",
    message: "Where can I find your return policy?",
    time: "1 hour ago",
    status: "Pending",
    color: "bg-emerald-100 text-emerald-700",
    statusColor: "bg-amber-50 text-amber-700",
  },
];

function ConversationTable() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">
        <div>
          <div className="flex items-center gap-2">
            <MessageCircle size={19} className="text-indigo-600" />
            <h2 className="text-base font-extrabold text-slate-900">
              Recent Conversations
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Monitor your latest customer interactions.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
        >
          View all <ArrowUpRight size={15} />
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead>
            <tr className="bg-slate-50/80">
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Customer
              </th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Message
              </th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Status
              </th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Time
              </th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {conversations.map((conversation) => (
              <tr
                key={conversation.id}
                className="transition hover:bg-slate-50/80"
              >
                {/* Customer */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${conversation.color}`}
                    >
                      {conversation.initials}
                    </div>

                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        {conversation.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {conversation.id}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Message */}
                <td className="max-w-[260px] px-6 py-4">
                  <p className="truncate text-xs text-slate-500">
                    {conversation.message}
                  </p>
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[10px] font-bold ${conversation.statusColor}`}
                  >
                    {conversation.status}
                  </span>
                </td>

                {/* Time */}
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-slate-400">
                    <Clock3 size={13} />
                    {conversation.time}
                  </span>
                </td>

                {/* Action */}
                <td className="px-6 py-4">
                  <button
                    type="button"
                    aria-label={`More actions for ${conversation.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
        <p className="text-xs text-slate-400">
          Showing <span className="font-bold text-slate-700">5</span> of{" "}
          <span className="font-bold text-slate-700">2,458</span> conversations
        </p>

        <button
          type="button"
          className="text-xs font-bold text-indigo-600 transition hover:text-indigo-800"
        >
          View all conversations →
        </button>
      </div>
    </section>
  );
}

export default ConversationTable;
