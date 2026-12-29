import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MessageCircle,
  UserRound,
  Bot,
  Clock3,
  FileText,
  AlertCircle,
} from "lucide-react";

import adminService from "../services/adminService";

function formatTime(date) {
  if (!date) return "Unknown time";

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) {
    return "Unknown time";
  }

  return value.toLocaleString();
}

function AdminConversationDetails() {
  const { conversationId } = useParams();
  const navigate = useNavigate();

  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchConversationDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await adminService.getConversationDetails(conversationId);

        if (response.success) {
          setConversation(response.conversation);
          setMessages(response.messages || []);
        } else {
          setError("Unable to load conversation details.");
        }
      } catch (err) {
        console.error("Conversation Details Error:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load conversation details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchConversationDetails();
  }, [conversationId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading conversation...
          </p>
        </div>
      </div>
    );
  }

  if (error || !conversation) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <AlertCircle size={40} className="mx-auto text-rose-500" />

          <h2 className="mt-4 text-xl font-bold text-slate-900">
            Conversation Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || "Unable to find this conversation."}
          </p>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const customerName = conversation.user?.name || "Unknown Customer";
  const customerEmail = conversation.user?.email || "No email available";
  const knowledgeBase =
    conversation.knowledgeBase?.title || "Unknown Knowledge Base";

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/dashboard")}
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </button>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <MessageCircle size={22} className="text-indigo-600" />

                <h1 className="text-2xl font-extrabold text-slate-900">
                  Conversation Details
                </h1>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                View complete customer and AI conversation history.
              </p>
            </div>

            <span
              className={`rounded-xl px-4 py-2 text-xs font-bold ${
                conversation.status === "active"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-200 text-slate-600"
              }`}
            >
              {conversation.status === "active" ? "Active" : "Closed"}
            </span>
          </div>
        </div>

        {/* Customer Information */}
        <div className="mb-6 grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <UserRound size={21} />
              </div>

              <div>
                <p className="text-xs text-slate-400">Customer</p>
                <h3 className="font-bold text-slate-800">
                  {customerName}
                </h3>
              </div>
            </div>

            <p className="mt-3 break-all text-xs text-slate-500">
              {customerEmail}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FileText size={21} />
              </div>

              <div>
                <p className="text-xs text-slate-400">Knowledge Base</p>
                <h3 className="font-bold text-slate-800">
                  {knowledgeBase}
                </h3>
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Connected company knowledge source
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <MessageCircle size={21} />
              </div>

              <div>
                <p className="text-xs text-slate-400">Total Messages</p>
                <h3 className="text-2xl font-extrabold text-slate-800">
                  {messages.length}
                </h3>
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Messages in this conversation
            </p>
          </div>
        </div>

        {/* Chat History */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="font-extrabold text-slate-900">
              Complete Chat History
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Customer messages and AI responses in chronological order.
            </p>
          </div>

          <div className="space-y-6 bg-slate-50/70 p-5 md:p-8">

            {messages.length === 0 ? (
              <div className="py-12 text-center">
                <MessageCircle
                  size={35}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-3 font-semibold text-slate-600">
                  No messages found
                </p>
              </div>
            ) : (
              messages.map((message) => {
                const isCustomer = message.sender === "customer";
                const isAdmin = message.sender === "admin";

                return (
                  <div
                    key={message._id}
                    className={`flex ${
                      isCustomer ? "justify-start" : "justify-end"
                    }`}
                  >
                    <div className="max-w-[90%] md:max-w-[75%]">

                      <div
                        className={`mb-2 flex items-center gap-2 ${
                          isCustomer ? "" : "justify-end"
                        }`}
                      >
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full ${
                            isCustomer
                              ? "bg-blue-100 text-blue-600"
                              : isAdmin
                                ? "bg-amber-100 text-amber-700"
                                : "bg-indigo-100 text-indigo-600"
                          }`}
                        >
                          {isCustomer ? (
                            <UserRound size={15} />
                          ) : isAdmin ? (
                            <UserRound size={15} />
                          ) : (
                            <Bot size={16} />
                          )}
                        </div>

                        <span className="text-xs font-bold text-slate-600">
                          {isCustomer
                            ? customerName
                            : isAdmin
                              ? "Admin"
                              : "AI Assistant"}
                        </span>
                      </div>

                      <div
                        className={`rounded-2xl p-4 shadow-sm ${
                          isCustomer
                            ? "rounded-tl-none border border-blue-100 bg-white"
                            : isAdmin
                              ? "rounded-tr-none bg-amber-50"
                              : "rounded-tr-none bg-indigo-600 text-white"
                        }`}
                      >
                        <p className="whitespace-pre-wrap break-words text-sm leading-7">
                          {message.message}
                        </p>
                      </div>

                      <div
                        className={`mt-2 flex items-center gap-1 text-[10px] text-slate-400 ${
                          isCustomer ? "" : "justify-end"
                        }`}
                      >
                        <Clock3 size={11} />
                        {formatTime(message.createdAt)}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="border-t border-slate-100 px-6 py-4">
            <p className="text-xs text-slate-400">
              Conversation ID: {conversation._id}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminConversationDetails;