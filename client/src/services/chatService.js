
import axios from "axios";

const API_URL = "http://localhost:5001/api/chat";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

const chatService = {
  // Send customer message
  sendMessage: async (question, knowledgeBaseId, conversationId = null) => {
    const response = await axios.post(
      API_URL,
      {
        question,
        knowledgeBaseId,
        ...(conversationId && { conversationId }),
      },
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  },

  // Get all customer conversations
  getConversations: async () => {
    const response = await axios.get(`${API_URL}/conversations`, {
      headers: getAuthHeaders(),
    });

    return response.data;
  },

  // Get messages of a specific conversation
  getConversationMessages: async (conversationId) => {
    const response = await axios.get(
      `${API_URL}/conversations/${conversationId}`,
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  },

  // Request human support
  requestHumanSupport: async (conversationId) => {
    const response = await axios.post(
      `${API_URL}/conversations/${conversationId}/handoff`,
      {},
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  },
};

export default chatService;
