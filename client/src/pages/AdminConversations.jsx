
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MessageSquare,
  Clock3,
  Eye,
  Lock,
  LockOpen,
  RefreshCw,
  Users,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import adminService from "../services/adminService";

const getInitials = (name = "Unknown Customer") => {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
};

const formatDate = (date) => {
  if (!date) return "Unknown date";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Unknown date";
  }

  return parsedDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const avatarColors = [
  "bg-violet-100 text-violet-700",
  "bg-blue-100 text-blue-700",
  "bg-pink-100 text-pink-700",
  "bg-amber-100 text-amber-700",
  "bg-emerald-100 text-emerald-700",
];

function AdminConversations() {
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch conversations
  const fetchConversations = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (status !== "all") {
        params.status = status;
      }

      if (search.trim()) {
        params.search = search.trim();
      }

      const response =
        await adminService.getAllConversations(params);

      if (response.success) {
        setConversations(response.conversations || []);
      } else {
        setError("Unable to load conversations.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load conversations. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchConversations();
    }, 400);

    return () => clearTimeout(timer);
  }, [search, status]);

  // Close or reopen conversation
  const handleStatusChange = async (conversation) => {
    const newStatus =
      conversation.status === "active" ? "closed" : "active";

    try {
      setUpdatingId(conversation._id);

      await adminService.updateConversationStatus(
        conversation._id,
        newStatus
      );

      await fetchConversations();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to update conversation status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSidebarNavigation = (page) => {
    if (page === "Overview") {
      navigate("/dashboard");
    }

    if (page === "Conversations") {
      navigate("/admin/conversations");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <div className="flex">
        <Sidebar
          activePage="Conversations"
          onNavigate={handleSidebarNavigation}
        />

        <main className="min-w-0 flex-1">
          <Topbar activePage="Conversations" />

          <div className="mx-auto max-w-[1600px] space-y-7 p-5 sm:p-7 lg:p-9">

            {/* Page Heading */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Workspace / Conversations
                </p>

                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Conversation Management
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Manage and monitor all customer conversations.
                </p>
              </div>

              <button
                onClick={fetchConversations}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </section>

            {/* Summary Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Users size={23} />
                </div>

                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Conversations Found
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                    {conversations.length}
                  </h3>
                </div>
              </div>
            </section>

            {/* Search and Filters */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                {/* Search */}
                <div className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 transition focus-within:border-indigo-300 focus-within:bg-white lg:max-w-md">
                  <Search size={18} className="text-slate-400" />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search customer name or email..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>

                {/* Status Filters */}
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "All", value: "all" },
                    { label: "Active", value: "active" },
                    { label: "Closed", value: "closed" },
                  ].map((filter) => (
                    <button
                      key={filter.value}
                      onClick={() => setStatus(filter.value)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                        status === filter.value
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                          : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Conversations Table */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              <div className="border-b border-slate-100 px-6 py-5">
                <div className="flex items-center gap-2">
                  <MessageSquare
                    size={19}
                    className="text-indigo-600"
                  />

                  <h3 className="font-extrabold text-slate-900">
                    All Conversations
                  </h3>
                </div>

                <p className="mt-1 text-xs text-slate-400">
                  View, manage and update customer conversations.
                </p>
              </div>

              {loading ? (
                <div className="space-y-4 p-6">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className="h-16 animate-pulse rounded-xl bg-slate-100"
                    />
                  ))}
                </div>
              ) : error ? (
                <div className="p-10 text-center">
                  <p className="font-semibold text-rose-600">
                    Failed to load conversations
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    {error}
                  </p>

                  <button
                    onClick={fetchConversations}
                    className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    Try Again
                  </button>
                </div>
              ) : conversations.length === 0 ? (
                <div className="p-12 text-center">
                  <MessageSquare
                    size={38}
                    className="mx-auto text-slate-300"
                  />

                  <h3 className="mt-3 font-bold text-slate-700">
                    No conversations found
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    Try another search or status filter.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1050px] text-left">

                    <thead>
                      <tr className="bg-slate-50">
                        {[
                          "Customer",
                          "Latest Message",
                          "Date",
                          "Status",
                          "Actions",
                        ].map((heading) => (
                          <th
                            key={heading}
                            className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400"
                          >
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {conversations.map((conversation, index) => {
                        const customerName =
                          conversation.user?.name ||
                          "Unknown Customer";

                        const customerEmail =
                          conversation.user?.email ||
                          "No email available";

                        const latestMessage =
                          conversation.latestMessage?.message ||
                          conversation.title ||
                          "No messages yet";

                        const isActive =
                          conversation.status === "active";

                        return (
                          <tr
                            key={conversation._id}
                            className="transition hover:bg-indigo-50/40"
                          >
                            {/* Customer */}
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div
                                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                                    avatarColors[
                                      index % avatarColors.length
                                    ]
                                  }`}
                                >
                                  {getInitials(customerName)}
                                </div>

                                <div>
                                  <p className="text-sm font-bold text-slate-800">
                                    {customerName}
                                  </p>

                                  <p className="mt-0.5 text-xs text-slate-400">
                                    {customerEmail}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* Latest Message */}
                            <td className="max-w-[280px] px-6 py-4">
                              <p className="truncate text-xs text-slate-500">
                                {latestMessage}
                              </p>
                            </td>

                            {/* Date */}
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-slate-500">
                                <Clock3 size={14} />
                                {formatDate(conversation.updatedAt)}
                              </span>
                            </td>

                            {/* Status */}
                            <td className="px-6 py-4">
                              <span
                                className={`rounded-lg px-3 py-1.5 text-[10px] font-bold ${
                                  isActive
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                {isActive ? "Active" : "Closed"}
                              </span>
                            </td>

                            {/* Actions */}
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">

                                <button
                                  onClick={() =>
                                    navigate(
                                      `/admin/conversations/${conversation._id}`
                                    )
                                  }
                                  title="View Details"
                                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-100 bg-indigo-50 text-indigo-600 transition hover:bg-indigo-600 hover:text-white"
                                >
                                  <Eye size={16} />
                                </button>

                                <button
                                  onClick={() =>
                                    handleStatusChange(conversation)
                                  }
                                  disabled={
                                    updatingId === conversation._id
                                  }
                                  title={
                                    isActive
                                      ? "Close Conversation"
                                      : "Reopen Conversation"
                                  }
                                  className={`flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold transition disabled:opacity-50 ${
                                    isActive
                                      ? "bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white"
                                      : "bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white"
                                  }`}
                                >
                                  {isActive ? (
                                    <Lock size={14} />
                                  ) : (
                                    <LockOpen size={14} />
                                  )}

                                  {updatingId === conversation._id
                                    ? "Updating..."
                                    : isActive
                                      ? "Close"
                                      : "Reopen"}
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {!loading && !error && conversations.length > 0 && (
                <div className="border-t border-slate-100 px-6 py-4">
                  <p className="text-xs text-slate-400">
                    Showing{" "}
                    <span className="font-bold text-slate-700">
                      {conversations.length}
                    </span>{" "}
                    conversations
                  </p>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminConversations;
