
import { useEffect, useState } from "react";
import {
  Users,
  UserRound,
  MessageSquare,
  MessagesSquare,
  FileText,
  Activity,
  ShieldCheck,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import adminService from "../services/adminService";
import ConversationTable from "../components/dashboard/ConversationTable";

function Dashboard() {
  const [activePage, setActivePage] = useState("Overview");

  // Dashboard Statistics
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Recent Conversations
  const [recentConversations, setRecentConversations] = useState([]);
  const [conversationsLoading, setConversationsLoading] = useState(true);
  const [conversationsError, setConversationsError] = useState("");

  // Logged-in User
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();

  // Fetch Dashboard Statistics
  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await adminService.getDashboardStats();

        if (response.success) {
          setStats(response.stats);
        } else {
          setError("Unable to load dashboard statistics.");
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to connect to the server. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  // Fetch Recent Conversations
  useEffect(() => {
    const fetchRecentConversations = async () => {
      try {
        setConversationsLoading(true);
        setConversationsError("");

        const response = await adminService.getRecentConversations();

        if (response.success) {
          setRecentConversations(response.conversations || []);
        } else {
          setConversationsError(
            "Unable to load recent conversations."
          );
        }
      } catch (err) {
        setConversationsError(
          err.response?.data?.message ||
            "Failed to load recent conversations."
        );
      } finally {
        setConversationsLoading(false);
      }
    };

    fetchRecentConversations();
  }, []);

  // Statistics Cards
  const statCards = stats
    ? [
        {
          title: "Total Users",
          value: stats.totalUsers,
          icon: Users,
        },
        {
          title: "Total Customers",
          value: stats.totalCustomers,
          icon: UserRound,
        },
        {
          title: "Total Conversations",
          value: stats.totalConversations,
          icon: MessageSquare,
        },
        {
          title: "Total Messages",
          value: stats.totalMessages,
          icon: MessagesSquare,
        },
      ]
    : [];

  // Additional Statistics
  const overviewItems = stats
    ? [
        {
          label: "Active Conversations",
          value: stats.activeConversations,
          icon: Activity,
        },
        {
          label: "Admin Accounts",
          value: stats.totalAdmins,
          icon: ShieldCheck,
        },
        {
          label: "Knowledge Base Documents",
          value: stats.totalKnowledgeBases,
          icon: FileText,
        },
      ]
    : [];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <div className="flex">
        <Sidebar
          activePage={activePage}
          onNavigate={setActivePage}
        />

        <main className="min-w-0 flex-1">
          <Topbar activePage={activePage} />

          <div className="mx-auto max-w-[1600px] space-y-8 p-5 sm:p-7 lg:p-9">

            {/* Welcome Section */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 text-sm font-medium text-slate-500">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>

                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Welcome back, {user.name || "Admin"} 👋
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                  Monitor your SupportIQ AI platform from one place.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Live Database Statistics
              </div>
            </section>

            {/* Statistics */}
            <section>
              <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Platform Overview
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Real statistics retrieved from your database.
                </p>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-white"
                    />
                  ))}
                </div>
              ) : error ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
                  <p className="font-semibold text-rose-700">
                    Dashboard Error
                  </p>

                  <p className="mt-1 text-sm text-rose-600">
                    {error}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {statCards.map((stat) => {
                    const Icon = stat.icon;

                    return (
                      <article
                        key={stat.title}
                        className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg sm:p-6"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-medium text-slate-500">
                              {stat.title}
                            </p>

                            <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                              {stat.value ?? 0}
                            </h3>
                          </div>

                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-all group-hover:bg-indigo-600 group-hover:text-white">
                            <Icon size={23} />
                          </div>
                        </div>

                        <p className="mt-5 text-xs font-medium text-emerald-600">
                          Current database total
                        </p>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Additional Statistics */}
            {!loading && !error && stats && (
              <section>
                <div className="mb-4">
                  <h2 className="text-lg font-bold text-slate-900">
                    More Statistics
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Additional information about your support platform.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {overviewItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                          <Icon size={22} />
                        </div>

                        <div>
                          <p className="text-sm text-slate-500">
                            {item.label}
                          </p>

                          <h3 className="mt-1 text-2xl font-bold text-slate-900">
                            {item.value ?? 0}
                          </h3>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Recent Conversations */}
            <section>
              <ConversationTable
                conversations={recentConversations}
                loading={conversationsLoading}
                error={conversationsError}
              />
            </section>

          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
