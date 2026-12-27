
import { useState } from "react";
import {
  Bot,
  Send,
  User,
  Sparkles,
  MessageCircle,
  Loader2,
} from "lucide-react";

import chatService from "../../services/chatService";

const KNOWLEDGE_BASE_ID = "6b312e7c72bd51e9aaaac7ad";

const ChatWindow = () => {
  const [message, setMessage] = useState("");
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! Welcome to RoyTech Solutions. How can I help you today?",
    },
  ]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const question = message.trim();

    setMessages((prev) => [
      ...prev,
      {
        sender: "customer",
        text: question,
      },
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
        },
      ]);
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
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-3xl h-[85vh] bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl">

        {/* Header */}
        <div className="flex items-center gap-3 p-5 border-b border-slate-800">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
            <Bot size={28} />
          </div>

          <div className="flex-1">
            <h2 className="font-bold text-lg">SupportIQ AI</h2>
            <p className="text-xs text-green-400">
              ● Online | AI Support Assistant
            </p>
          </div>

          <Sparkles className="text-blue-400" />
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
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
                <p className="text-sm leading-7 whitespace-pre-wrap">
                  {msg.text}
                </p>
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
            <MessageCircle className="ml-2 text-slate-400" size={20} />

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask anything about RoyTech Solutions..."
              disabled={loading}
              className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-slate-500 px-2 py-2"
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
    </div>
  );
};

export default ChatWindow;
