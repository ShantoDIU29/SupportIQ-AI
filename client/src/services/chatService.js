
import axios from "axios";

const API_URL = "http://localhost:5001/api/chat";

const chatService = {
  sendMessage: async (question, knowledgeBaseId, conversationId = null) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
      API_URL,
      {
        question,
        knowledgeBaseId,
        ...(conversationId && { conversationId }),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  },

  getConversations: async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${API_URL}/conversations`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  },

  getConversationMessages: async (conversationId) => {
    const token = localStorage.getItem("token");

    const response = await axios.get(
      `${API_URL}/conversations/${conversationId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  },
};

export default chatService;
