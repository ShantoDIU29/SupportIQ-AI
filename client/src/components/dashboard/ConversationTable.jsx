
import { useNavigate } from "react-router-dom";
import { MessageCircle, Clock3 } from "lucide-react";

// Generate customer initials
const getInitials = (name = "Unknown Customer") => {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
};

// Format conversation time
const formatTime = (date) => {
  if (!date) return "Unknown time";

  const now = new Date();
  const createdAt = new Date(date);

  if (Number.isNaN(createdAt.getTime())) {
    return "Unknown time";
  }

  const diff = Math.max(0, now - createdAt);
  const minutes = Math.floor(diff / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours} hr ago`;

  const days = Math.floor(hours / 24);

  if (days < 7) return `${days} days ago`;

  return createdAt.toLocaleDateString();
};

// Customer avatar colors
const avatarColors = [
  "bg-violet-100 text-violet-700",
  "bg-blue-100 text-blue-700",
  "bg-pink-100 text-pink-700",
  "bg-amber-100 text-amber-700",
  "bg-emerald-100 text-emerald-700",
];

function ConversationTable({
  conversations = [],
  loading = false,
  error = "",
}) {
  const navigate = useNavigate();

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

        <div className="rounded-xl bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-600">
          {conversations.length} Recent
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="space-y-4 p-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-16 animate-pulse rounded-xl bg-slate-100"
            />
          ))}
        </div>
      ) : error ? (
        /* Error State */
        <div className="p-10 text-center">
          <p className="font-semibold text-rose-600">
            Failed to load conversations
          </p>

          <p className="mt-2 text-sm text-slate-500">
            {error}
          </p>
        </div>
      ) : conversations.length === 0 ? (
        /* Empty State */
        <div className="p-12 text-center">
          <MessageCircle
            size={35}
            className="mx-auto text-slate-300"
          />

          <h3 className="mt-3 font-bold text-slate-700">
            No conversations yet
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Customer conversations will appear here.
          </p>
        </div>
      ) : (
        /* Conversations Table */
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">

            <thead>
              <tr className="bg-slate-50/80">
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Customer
                </th>

                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Latest Message
                </th>

                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Status
                </th>

                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Time
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {conversations.map((conversation, index) => {
                const customerName =
                  conversation.user?.name || "Unknown Customer";

                const customerEmail =
                  conversation.user?.email || "No email available";

                const latestMessage =
                  conversation.latestMessage?.message ||
                  conversation.title ||
                  "No messages yet";

                const status = conversation.status || "active";
                const isActive = status === "active";

                const conversationTime =
                  conversation.latestMessage?.createdAt ||
                  conversation.updatedAt;

                return (
                  <tr
                    key={conversation._id}
                    onClick={() =>
                      navigate(
                        `/admin/conversations/${conversation._id}`
                      )
                    }
                    className="cursor-pointer transition hover:bg-indigo-50/50"
                    title="View conversation details"
                  >
                    {/* Customer */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                            avatarColors[index % avatarColors.length]
                          }`}
                        >
                          {getInitials(customerName)}
                        </div>

                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            {customerName}
                          </p>

                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {customerEmail}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Latest Message */}
                    <td className="max-w-[300px] px-6 py-4">
                      <p className="truncate text-xs text-slate-500">
                        {latestMessage}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[10px] font-bold ${
                          isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {isActive ? "Active" : "Closed"}
                      </span>
                    </td>

                    {/* Time */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-slate-400">
                        <Clock3 size={13} />
                        {formatTime(conversationTime)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer */}
      {!loading && !error && conversations.length > 0 && (
        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
          <p className="text-xs text-slate-400">
            Showing{" "}
            <span className="font-bold text-slate-700">
              {conversations.length}
            </span>{" "}
            recent conversations
          </p>

          <span className="text-xs font-semibold text-slate-400">
            Live database data
          </span>
        </div>
      )}
    </section>
  );
}

export default ConversationTable;
