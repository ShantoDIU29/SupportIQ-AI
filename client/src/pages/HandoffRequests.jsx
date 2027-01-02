
import { useEffect, useState } from "react";
import {
  Headset,
  RefreshCw,
  Clock,
  User,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import adminService from "../services/adminService";

function HandoffRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [assigningId, setAssigningId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await adminService.getHandoffRequests();

      setRequests(response.conversations || response.handoffs || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load handoff requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleAssign = async (conversationId) => {
    try {
      setAssigningId(conversationId);
      setError("");
      setSuccess("");

      await adminService.assignConversation(conversationId);

      setSuccess("Conversation assigned successfully.");
      await loadRequests();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to assign conversation."
      );
    } finally {
      setAssigningId(null);
    }
  };

  const getCustomerName = (conversation) => {
    return (
      conversation.user?.name ||
      conversation.user?.fullName ||
      conversation.user?.email ||
      "Unknown Customer"
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar activePage="Handoff Requests" />

      <main className="min-h-screen p-6 transition-all duration-300 md:ml-[270px] md:p-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
              <Headset size={17} />
              Customer Support
            </div>

            <h1 className="text-2xl font-extrabold text-slate-900">
              Handoff Requests
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage customer requests for human support.
            </p>
          </div>

          <button
            onClick={loadRequests}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Requests
              </p>
              <Headset className="text-indigo-600" size={21} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {requests.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Pending
              </p>
              <Clock className="text-amber-500" size={21} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {
                requests.filter(
                  (item) => item.supportStatus === "requested"
                ).length
              }
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Assigned
              </p>
              <CheckCircle className="text-emerald-600" size={21} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {
                requests.filter(
                  (item) => item.supportStatus === "assigned"
                ).length
              }
            </h2>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <CheckCircle size={18} />
            {success}
          </div>
        )}

        {/* Request List */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="font-bold text-slate-900">
              Support Queue
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Customer conversations waiting for human support.
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 py-16 text-slate-500">
              <Loader2 className="animate-spin" size={22} />
              Loading requests...
            </div>
          ) : requests.length === 0 ? (
            <div className="py-16 text-center">
              <Headset
                size={40}
                className="mx-auto mb-3 text-slate-300"
              />
              <h3 className="font-semibold text-slate-700">
                No handoff requests
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                New customer requests will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {requests.map((conversation) => {
                const isAssigned =
                  conversation.supportStatus === "assigned";

                return (
                  <div
                    key={conversation._id}
                    className="flex flex-col justify-between gap-5 p-6 transition hover:bg-slate-50 lg:flex-row lg:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            isAssigned
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {isAssigned ? "Assigned" : "Pending"}
                        </span>

                        <span className="text-xs text-slate-400">
                          ID: {conversation._id}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900">
                        {conversation.title || "Customer Conversation"}
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                        <span className="flex items-center gap-2">
                          <User size={15} />
                          {getCustomerName(conversation)}
                        </span>

                        <span className="flex items-center gap-2">
                          <MessageSquare size={15} />
                          {conversation.user?.email || "No email"}
                        </span>

                        <span className="flex items-center gap-2">
                          <Clock size={15} />
                          {conversation.handoffRequestedAt
                            ? new Date(
                                conversation.handoffRequestedAt
                              ).toLocaleString()
                            : "Time unavailable"}
                        </span>
                      </div>

                      {isAssigned && conversation.assignedAdmin && (
                        <p className="mt-3 text-xs font-medium text-emerald-700">
                          Assigned to:{" "}
                          {conversation.assignedAdmin.name ||
                            conversation.assignedAdmin.email ||
                            "Admin"}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {!isAssigned && (
                        <button
                          onClick={() =>
                            handleAssign(conversation._id)
                          }
                          disabled={assigningId === conversation._id}
                          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                        >
                          {assigningId === conversation._id ? (
                            <Loader2
                              size={16}
                              className="animate-spin"
                            />
                          ) : (
                            <CheckCircle size={16} />
                          )}
                          Accept Request
                        </button>
                      )}

                      <button
                        onClick={() =>
                          navigate(
                            `/admin/conversations/${conversation._id}`
                          )
                        }
                        className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        View Conversation
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default HandoffRequests;
