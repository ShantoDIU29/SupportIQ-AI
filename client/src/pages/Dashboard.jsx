
import { useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import StatCard from "../components/dashboard/StatCard";
import ConversationTable from "../components/dashboard/ConversationTable";
import AnalyticsChart from "../components/dashboard/AnalyticsChart";

function Dashboard() {
  const [activePage, setActivePage] = useState("Overview");

  const stats = [
    {
      title: "Total Conversations",
      value: "2,458",
      change: "+12.8%",
      description: "vs. last month",
      type: "conversations",
    },
    {
      title: "AI Resolved",
      value: "1,892",
      change: "+18.2%",
      description: "vs. last month",
      type: "resolved",
    },
    {
      title: "Resolution Rate",
      value: "76.9%",
      change: "+5.4%",
      description: "vs. last month",
      type: "rate",
    },
    {
      title: "Avg. Response Time",
      value: "1.2s",
      change: "-0.8s",
      description: "vs. last month",
      type: "response",
    },
  ];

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
                  Monday, December 21, 2026
                </p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Welcome back, Admin 👋
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                  Here's what's happening with your support team today.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Demo Dashboard Data
              </div>
            </section>

            {/* Analytics Cards */}
            <section>
              <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Overview
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Monitor your customer support performance.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <StatCard key={stat.title} {...stat} />
                ))}
              </div>
            </section>

            {/* Analytics */}
            <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
              <div className="min-w-0 xl:col-span-2">
                <AnalyticsChart />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                  AI Performance
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your AI assistant's performance summary.
                </p>

                <div className="mt-7 space-y-6">
                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-slate-600">
                        AI Resolution
                      </span>
                      <span className="font-bold text-slate-900">76.9%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[76.9%] rounded-full bg-indigo-500" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-slate-600">
                        Customer Satisfaction
                      </span>
                      <span className="font-bold text-slate-900">94.2%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[94.2%] rounded-full bg-emerald-500" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-slate-600">
                        AI Availability
                      </span>
                      <span className="font-bold text-slate-900">99.9%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[99.9%] rounded-full bg-sky-500" />
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-xl bg-indigo-50 p-4">
                  <p className="text-sm font-semibold text-indigo-900">
                    AI is performing well!
                  </p>
                  <p className="mt-1 text-xs leading-5 text-indigo-700">
                    Your assistant is handling most customer questions
                    automatically.
                  </p>
                </div>
              </div>
            </section>

            {/* Recent Conversations */}
            <section>
              <ConversationTable />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
