
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  MessageCircle,
  UserRound,
  Bot,
  Clock3,
  FileText,
  AlertCircle,
  Headset,
  Send,
  Loader2,
  CheckCircle,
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

  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchConversationDetails = useCallback(async () => {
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
      setError(
        err.response?.data?.message ||
          "Failed to load conversation details."
      );
    } finally {
      setLoading(false);
    }
  }, [conversationId]);

  useEffect(() => {
    fetchConversationDetails();
  }, [fetchConversationDetails]);

  const handleReply = async (e) => {
    e.preventDefault();

    if (!reply.trim()) return;

    try {
      setSending(true);
      setError("");
      setSuccess("");

      await adminService.replyToConversation(
        conversationId,
        reply.trim()
      );

      setReply("");
      setSuccess("Reply sent successfully!");

      await fetchConversationDetails();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to send reply."
      );
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2
            size={35}
            className="mx-auto animate-spin text-indigo-600"
          />
          <p className="mt-4 text-sm text-slate-500">
            Loading conversation...
          </p>
        </div>
      </div>
    );
  }

  if (error && !conversation) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center">
          <AlertCircle
            size={40}
            className="mx-auto text-rose-500"
          />

          <h2 className="mt-4 text-xl font-bold text-slate-900">
            Conversation Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error}
          </p>

          <button
            onClick={() => navigate("/admin/handoff-requests")}
            className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white"
          >
            Back to Handoff Requests
          </button>
        </div>
      </div>
    );
  }

  const customerName =
    conversation?.user?.name || "Unknown Customer";

  const customerEmail =
    conversation?.user?.email || "No email available";

  const knowledgeBase =
    conversation?.knowledgeBase?.title ||
    "Unknown Knowledge Base";

  const supportStatus = conversation?.supportStatus || "ai";

  const isResolved = supportStatus === "resolved";

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/admin/handoff-requests")}
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"
          >
            <ArrowLeft size={17} />
            Back to Handoff Requests
          </button>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <MessageCircle
                  size={22}
                  className="text-indigo-600"
                />

                <h1 className="text-2xl font-extrabold text-slate-900">
                  Conversation Details
                </h1>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                Manage customer conversations and provide human support.
              </p>
            </div>

            <span className={`rounded-xl px-4 py-2 text-xs font-bold ${
              supportStatus === "assigned"
                ? "bg-emerald-50 text-emerald-700"
                : supportStatus === "requested"
                  ? "bg-amber-50 text-amber-700"
                  : isResolved
                    ? "bg-slate-200 text-slate-600"
                    : "bg-indigo-50 text-indigo-700"
            }`}>
              {supportStatus.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Customer Information */}
        <div className="mb-6 grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <UserRound
                size={21}
                className="text-indigo-600"
              />

              <div>
                <p className="text-xs text-slate-400">
                  Customer
                </p>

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
              <FileText
                size={21}
                className="text-blue-600"
              />

              <div>
                <p className="text-xs text-slate-400">
                  Knowledge Base
                </p>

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
              <MessageCircle
                size={21}
                className="text-emerald-600"
              />

              <div>
                <p className="text-xs text-slate-400">
                  Total Messages
                </p>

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

        {/* Alerts */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <CheckCircle size={18} />
            {success}
          </div>
        )}

        {/* Chat History */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="font-extrabold text-slate-900">
              Complete Chat History
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Customer, AI and Admin messages.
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
                const isCustomer =
                  message.sender === "customer";

                const isAdmin =
                  message.sender === "admin";

                return (
                  <div
                    key={message._id}
                    className={`flex ${
                      isCustomer
                        ? "justify-start"
                        : "justify-end"
                    }`}
                  >
                    <div className="max-w-[90%] md:max-w-[75%]">

                      <div className={`mb-2 flex items-center gap-2 ${
                        isCustomer ? "" : "justify-end"
                      }`}>
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          isCustomer
                            ? "bg-blue-100 text-blue-600"
                            : isAdmin
                              ? "bg-amber-100 text-amber-700"
                              : "bg-indigo-100 text-indigo-600"
                        }`}>
                          {isCustomer || isAdmin ? (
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

                      <div className={`rounded-2xl p-4 shadow-sm ${
                        isCustomer
                          ? "rounded-tl-none border border-blue-100 bg-white"
                          : isAdmin
                            ? "rounded-tr-none bg-amber-50"
                            : "rounded-tr-none bg-indigo-600 text-white"
                      }`}>
                        <p className="whitespace-pre-wrap break-words text-sm leading-7">
                          {message.message}
                        </p>
                      </div>

                      <div className={`mt-2 flex items-center gap-1 text-[10px] text-slate-400 ${
                        isCustomer ? "" : "justify-end"
                      }`}>
                        <Clock3 size={11} />
                        {formatTime(message.createdAt)}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Admin Reply */}
          <div className="border-t border-slate-200 bg-white p-5 md:p-6">

            <div className="mb-4 flex items-center gap-2">
              <Headset
                size={19}
                className="text-indigo-600"
              />

              <h3 className="font-bold text-slate-900">
                Reply to Customer
              </h3>
            </div>

            {isResolved ? (
              <p className="rounded-xl bg-slate-100 p-4 text-sm text-slate-500">
                This conversation has been resolved. Reply is disabled.
              </p>
            ) : (
              <form onSubmit={handleReply}>
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Write your reply to the customer..."
                  rows={4}
                  disabled={sending}
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 disabled:opacity-60"
                />

                <div className="mt-3 flex justify-end">
                  <button
                    type="submit"
                    disabled={!reply.trim() || sending}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {sending ? (
                      <Loader2
                        size={17}
                        className="animate-spin"
                      />
                    ) : (
                      <Send size={17} />
                    )}

                    {sending ? "Sending..." : "Send Reply"}
                  </button>
                </div>
              </form>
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
