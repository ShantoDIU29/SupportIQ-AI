

import {
  Bot,
  LayoutDashboard,
  MessageSquare,
  BookOpen,
  Users,
  ChartNoAxesCombined,
  Settings,
  LifeBuoy,
  Sparkles,
  Headset,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Overview", icon: LayoutDashboard },
      { name: "Conversations", icon: MessageSquare, badge: "12" },
      { name: "Handoff Requests", icon: Headset },
      { name: "Knowledge Base", icon: BookOpen },
      { name: "Customers", icon: Users },
    ],
  },
  {
    title: "INSIGHTS",
    items: [
      { name: "Analytics", icon: ChartNoAxesCombined },
    ],
  },
];

function Sidebar({
  activePage = "Overview",
  onNavigate,
  collapsed = false,
}) {
  const navigate = useNavigate();

  const handleNavigation = (page) => {
    const routes = {
      Overview: "/dashboard",
      Conversations: "/admin/conversations",
      "Handoff Requests": "/admin/handoff-requests",
      "Knowledge Base": "/admin/knowledge-base",
    };

    if (routes[page]) {
      navigate(routes[page]);
    }

    onNavigate?.(page);
  };

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-slate-200 bg-white transition-all duration-300 ${
        collapsed ? "w-[88px]" : "w-[270px]"
      }`}
    >
      {/* Brand */}
      <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <Bot size={23} />
          </div>

          {!collapsed && (
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                SupportIQ<span className="text-indigo-600">.</span>
              </h2>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
                AI Workspace
              </p>
            </div>
          )}
        </div>

        {!collapsed && (
          <Sparkles size={17} className="text-indigo-400" />
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
        {navigation.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.8px] text-slate-400">
                {section.title}
              </p>
            )}

            <div className="space-y-1.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.name;

                return (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item.name)}
                    title={collapsed ? item.name : undefined}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                      isActive
                        ? "bg-indigo-50 font-semibold text-indigo-700 shadow-sm shadow-indigo-100"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <Icon
                      size={19}
                      className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                        isActive ? "text-indigo-600" : ""
                      }`}
                    />

                    {!collapsed && (
                      <>
                        <span className="flex-1 text-[13px]">
                          {item.name}
                        </span>

                        {item.badge && (
                          <span className="rounded-lg bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Settings */}
        <div>
          {!collapsed && (
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.8px] text-slate-400">
              PREFERENCES
            </p>
          )}

          <button
            onClick={() => handleNavigation("Settings")}
            title={collapsed ? "Settings" : undefined}
            className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all ${
              activePage === "Settings"
                ? "bg-indigo-50 font-semibold text-indigo-700"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Settings
              size={19}
              className="shrink-0 transition-transform duration-300 group-hover:rotate-45"
            />

            {!collapsed && (
              <span className="text-[13px]">Settings</span>
            )}
          </button>
        </div>
      </nav>

      {/* Help Card */}
      {!collapsed && (
        <div className="mx-4 mb-5 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white shadow-lg shadow-indigo-200/50">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
            <LifeBuoy size={19} />
          </div>

          <h3 className="text-sm font-bold">Need a hand?</h3>

          <p className="mt-1 text-[11px] leading-5 text-indigo-100">
            Our support team is here to help you.
          </p>

          <button
            type="button"
            className="mt-3 w-full rounded-lg bg-white px-3 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-50"
          >
            Get Support
          </button>
        </div>
      )}

      {/* User Profile */}
      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-slate-50">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
            SR
          </div>

          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-slate-800">
                Admin User
              </p>
              <p className="truncate text-xs text-slate-400">
                admin@supportiq.ai
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
