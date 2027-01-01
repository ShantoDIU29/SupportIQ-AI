
import { useEffect, useState } from "react";
import {
  Bot,
  Send,
  User,
  Sparkles,
  MessageCircle,
  Loader2,
  Plus,
  History,
  Menu,
  X,
  BookOpen,
  FileText,
} from "lucide-react";

import chatService from "../../services/chatService";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const KNOWLEDGE_BASE_ID = "6b36aac2193c430b0a0bbde0";

const ChatWindow = () => {
  const [message, setMessage] = useState("");
  const [conversationId, setConversationId] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! Welcome to RoyTech Solutions. How can I help you today?",
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load conversation history
  const loadConversations = async () => {
    try {
      const response = await chatService.getConversations();
      setConversations(response.conversations || []);
    } catch (err) {
      console.error("History Error:", err);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  // Start a new conversation
  const handleNewChat = () => {
    setConversationId(null);
    setMessages([
      {
        sender: "ai",
        text: "Hello! Welcome to RoyTech Solutions. How can I help you today?",
      },
    ]);
    setError("");
    setSidebarOpen(false);
  };

  // Open an existing conversation
  const handleOpenConversation = async (id) => {
    try {
      setLoading(true);
      setError("");

      const response =
        await chatService.getConversationMessages(id);

      setConversationId(id);

      setMessages(
        (response.messages || []).map((msg) => ({
          sender: msg.sender,
          text: msg.message,
        }))
      );

      setSidebarOpen(false);
    } catch (err) {
      console.error("Conversation Error:", err);
      setError(
        err.response?.data?.message ||
          "Could not load conversation."
      );
    } finally {
      setLoading(false);
    }
  };

  // Send message
  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const question = message.trim();

    setMessages((prev) => [
      ...prev,
      { sender: "customer", text: question },
    ]);

    setMessage("");
    setLoading(true);
    setError("");

    try {
      const response = await chatService.sendMessage(
        question,
        KNOWLEDGE_BASE_ID,
        conversationId
      );

      setConversationId(response.conversationId);

      setMessages((prev) => [
  ...prev,
  {
    sender: "ai",
    text: response.aiMessage.message,
    sources: response.sources || [],
  },
]);

      await loadConversations();
    } catch (err) {
      console.error("Chat API Error:", err);
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-72 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 md:relative md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Bot className="text-blue-400" size={26} />
            <h2 className="font-bold text-lg">SupportIQ AI</h2>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-slate-400"
          >
            <X size={21} />
          </button>
        </div>

        <div className="p-4">
          <button
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 rounded-xl py-3 font-medium transition"
          >
            <Plus size={19} />
            New Chat
          </button>
        </div>

        <div className="px-4 pb-2 flex items-center gap-2 text-slate-400">
          <History size={17} />
          <span className="text-sm font-medium">
            Recent Conversations
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-2">
          {historyLoading ? (
            <p className="text-sm text-slate-500 p-3">
              Loading history...
            </p>
          ) : conversations.length === 0 ? (
            <p className="text-sm text-slate-500 p-3">
              No conversations yet.
            </p>
          ) : (
            conversations.map((conversation) => (
              <button
                key={conversation._id}
                onClick={() =>
                  handleOpenConversation(conversation._id)
                }
                className={`w-full text-left p-3 rounded-lg transition ${
                  conversationId === conversation._id
                    ? "bg-slate-800 border border-blue-500/40"
                    : "hover:bg-slate-800"
                }`}
              >
                <p className="text-sm truncate font-medium">
                  {conversation.title || "New Conversation"}
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  {conversation.status || "active"}
                </p>
              </button>
            ))
          )}
        </div>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
          Powered by SupportIQ AI
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-20 md:hidden"
        />
      )}

      {/* Main Chat */}
      <main className="flex-1 min-w-0 flex items-center justify-center p-3 md:p-5">
        <div className="w-full max-w-4xl h-[92vh] bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl">

          {/* Header */}
          <div className="flex items-center gap-3 p-4 md:p-5 border-b border-slate-800">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-slate-300"
            >
              <Menu size={23} />
            </button>

            <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center">
              <Bot size={26} />
            </div>

            <div className="flex-1">
              <h2 className="font-bold text-lg">AI Support Assistant</h2>
              <p className="text-xs text-green-400">
                ● Online
              </p>
            </div>

            <Sparkles className="text-blue-400" />
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  msg.sender === "customer"
                    ? "flex-row-reverse"
                    : "flex-row"
                }`}
              >
                <div
                  className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center ${
                    msg.sender === "ai"
                      ? "bg-blue-600"
                      : "bg-slate-700"
                  }`}
                >
                  {msg.sender === "ai" ? (
                    <Bot size={19} />
                  ) : (
                    <User size={19} />
                  )}
                </div>

                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.sender === "ai"
                      ? "bg-slate-800 rounded-tl-none"
                      : "bg-blue-600 rounded-tr-none"
                  }`}
                >
                  
<div>
  <div className="text-sm leading-7 break-words">
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      p: ({ children }) => (
        <p className="mb-2 last:mb-0">{children}</p>
      ),
      strong: ({ children }) => (
        <strong className="font-bold text-white">
          {children}
        </strong>
      ),
      ul: ({ children }) => (
        <ul className="list-disc pl-5 my-2 space-y-1">
          {children}
        </ul>
      ),
      ol: ({ children }) => (
        <ol className="list-decimal pl-5 my-2 space-y-1">
          {children}
        </ol>
      ),
      li: ({ children }) => <li>{children}</li>,
    }}
  >
    {msg.text.replace(/\\([*_`])/g, "$1")}
  </ReactMarkdown>
</div>

  {msg.sender === "ai" && msg.sources?.length > 0 && (
    <div className="mt-4 pt-3 border-t border-slate-700">
      <div className="flex items-center gap-2 mb-3">
        <BookOpen size={15} className="text-blue-400" />
        <span className="text-xs font-semibold text-slate-300">
          Knowledge Sources
        </span>
      </div>

      <div className="space-y-2">
        {msg.sources.map((source, sourceIndex) => (
          <div
            key={source.chunkId || sourceIndex}
            className="flex items-center gap-3 bg-slate-900/70 border border-slate-700 rounded-lg p-3"
          >
            <FileText size={18} className="text-red-400 shrink-0" />

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-200 truncate">
                {source.fileName || source.documentTitle}
              </p>

              <p className="text-[11px] text-slate-400 mt-1">
                {source.documentTitle} · Chunk{" "}
                {(source.chunkIndex ?? 0) + 1}
              </p>
            </div>

            <span className="text-[10px] text-green-400">
              Source
            </span>
          </div>
        ))}
      </div>
    </div>
  )}
</div>

                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center">
                  <Bot size={19} />
                </div>

                <div className="bg-slate-800 rounded-xl px-4 py-3 flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" />
                  <span className="text-sm text-slate-300">
                    SupportIQ AI is thinking...
                  </span>
                </div>
              </div>
            )}

            {error && (
              <p className="text-sm text-red-400 text-center">
                {error}
              </p>
            )}
          </div>

          {/* Message Input */}
          <form
            onSubmit={handleSendMessage}
            className="p-4 border-t border-slate-800"
          >
            <div className="flex items-center gap-3 bg-slate-800 rounded-xl p-2">
              <MessageCircle
                className="ml-2 text-slate-400"
                size={20}
              />

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask anything about RoyTech Solutions..."
                disabled={loading}
                className="flex-1 min-w-0 bg-transparent outline-none text-sm text-white placeholder:text-slate-500 px-2 py-2"
              />

              <button
                type="submit"
                disabled={!message.trim() || loading}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed p-3 rounded-lg transition"
              >
                <Send size={18} />
              </button>
            </div>

            <p className="text-center text-xs text-slate-500 mt-3">
              Powered by SupportIQ AI
            </p>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ChatWindow;
